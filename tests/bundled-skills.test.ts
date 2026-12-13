import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it, vi } from "vitest";

import { verifyUpstreamLock } from "../scripts/sync-upstream-skills.mjs";
import { parseFrontmatter } from "../src/agents.js";
import { runProjectSync } from "../src/installer.js";
import type { AgentId, Language } from "../src/types.js";
import { SUPPORTED_AGENTS } from "../src/types.js";

const repoRoot = fileURLToPath(new URL("..", import.meta.url));

const L1_SKILLS = [
  "l1-chore",
  "l1-evo",
  "l1-fast",
  "l1-feature",
  "l1-hotfix",
  "l1-idea",
  "l1-onboard",
  "l1-planning",
  "l1-sprint",
  "l1-task",
] as const;

const ALL_SKILLS = [
  "code-review",
  "codebase-design",
  "diagnosing-bugs",
  "domain-modeling",
  "grilling",
  ...L1_SKILLS,
  "ponytail",
  "ponytail-audit",
  "ponytail-debt",
  "ponytail-review",
  "prototype",
  "retro",
  "tdd",
  "writing-for-agents",
] as const;

const COMMAND_SKILLS = [
  "l1-chore",
  "l1-evo",
  "l1-fast",
  "l1-feature",
  "l1-hotfix",
  "l1-idea",
  "l1-onboard",
  "l1-planning",
  "l1-sprint",
  "l1-task",
  "ponytail",
  "ponytail-audit",
  "ponytail-debt",
  "ponytail-review",
  "retro",
] as const;

const tempDirs: string[] = [];

afterEach(() => {
  for (const dir of tempDirs.splice(0)) rmSync(dir, { recursive: true, force: true });
});

// Every place a skill lands in a project: the l1dder/ copy and each agent's skills folder.
const SKILL_ROOTS = ["l1dder/skills", ".claude/skills", ".cursor/skills", ".agents/skills"];
// Paths in backticks that start with these name project files, not files next to the skill.
const PROJECT_DIRS = new Set(["docs", "l1dder", "src", "assets", "tests", "tasks", ".claude", ".cursor", ".agents"]);
const CONFLICT = /^(<{7}|>{7}|={7})( |$)/m;

function install(language: Language, agents: readonly AgentId[]): string {
  const dir = mkdtempSync(join(tmpdir(), "l1dder-skills-"));
  tempDirs.push(dir);
  runProjectSync({ projectDir: dir, rootDir: "l1dder", language, agents, force: false, updateGitignore: false });
  return dir;
}

function directories(dir: string): string[] {
  return readdirSync(dir)
    .filter((entry) => entry !== ".DS_Store" && statSync(join(dir, entry)).isDirectory())
    .sort();
}

function markdownFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) return markdownFiles(path);
    return entry.endsWith(".md") ? [path] : [];
  });
}

// Links to files next to the skill: markdown links, and backticked paths like `scripts/x.sh`.
function localReferences(markdown: string): string[] {
  const prose = markdown.replace(/^\s*```[\s\S]*?^\s*```/gm, "");
  const links = prose
    .split("\n")
    // A link inside inline code is an example to write into docs/, not a link of the skill.
    .flatMap((line) => [...line.matchAll(/\]\(([^)\s]+)\)/g)].filter((match) => (line.slice(0, match.index).split("`").length - 1) % 2 === 0))
    .map((match) => (match[1] ?? "").split("#")[0] ?? "")
    .filter((target) => target && !/^[a-z]+:/i.test(target));
  const paths = [...prose.matchAll(/`([\w.-]+\/[\w./-]+\.\w+)`/g)]
    .map((match) => match[1] ?? "")
    .filter((path) => !PROJECT_DIRS.has(path.split("/")[0] ?? ""));
  return [...links, ...paths];
}

function brokenReferences(project: string): string[] {
  const broken: string[] = [];
  for (const root of SKILL_ROOTS) {
    const skillsDir = join(project, root);
    for (const file of markdownFiles(skillsDir)) {
      for (const target of localReferences(readFileSync(file, "utf-8"))) {
        if (!existsSync(join(dirname(file), target))) broken.push(`${relative(project, file)} -> ${target}`);
      }
    }
  }
  return broken;
}

function conflictLeftovers(dir: string, from: string): string[] {
  return markdownFiles(dir)
    .filter((file) => CONFLICT.test(readFileSync(file, "utf-8")))
    .map((file) => relative(from, file));
}

describe("upstream skills lock", () => {
  it("matches assets/skills-core byte for byte without calling the network", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const result = verifyUpstreamLock({
      lockPath: join(repoRoot, "assets/upstream-skills.json"),
      skillsCoreDir: join(repoRoot, "assets/skills-core"),
    });
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
    expect(result).toEqual({ ok: true, missing: [], extra: [], mismatched: [] });
  });
});

describe.each(["ru", "en"] as const)("bundled skills (%s)", (language) => {
  it("keeps only the 10 l1 skills in the language catalog", () => {
    const skillsDir = join(repoRoot, "assets/i18n", language, "skills");
    expect(directories(skillsDir)).toEqual([...L1_SKILLS]);
    expect(conflictLeftovers(skillsDir, skillsDir)).toEqual([]);
  });

  it("installs all 23 skills into every agent with valid frontmatter and no broken links", () => {
    const project = install(language, SUPPORTED_AGENTS);
    const cursorOnly = install(language, ["cursor"]);
    const expected = [...ALL_SKILLS];

    for (const root of ["l1dder/skills", ".agents/skills", ".claude/skills"]) {
      expect(directories(join(project, root)), root).toEqual(expected);
    }
    expect(directories(join(cursorOnly, ".cursor/skills"))).toEqual(expected);

    for (const root of [join(project, "l1dder/skills"), join(project, ".agents/skills"), join(project, ".claude/skills"), join(cursorOnly, ".cursor/skills")]) {
      for (const name of expected) {
        const parsed = parseFrontmatter(readFileSync(join(root, name, "SKILL.md"), "utf-8"));
        expect(parsed.data["name"], `${root}/${name}`).toBe(name);
        expect((parsed.data["description"] ?? "").trim().length, `${root}/${name}`).toBeGreaterThan(0);
      }
    }

    const workflowFiles = COMMAND_SKILLS.map((name) => `${name}.md`);
    const promptFiles = COMMAND_SKILLS.map((name) => `${name}.prompt.md`);
    const workflows = join(project, ".windsurf/workflows");
    const prompts = join(project, ".github/prompts");
    expect(readdirSync(workflows).filter((entry) => entry !== ".DS_Store").sort()).toEqual([...workflowFiles].sort());
    expect(readdirSync(prompts).filter((entry) => entry !== ".DS_Store").sort()).toEqual([...promptFiles].sort());
    for (const name of COMMAND_SKILLS) {
      const workflow = parseFrontmatter(readFileSync(join(workflows, `${name}.md`), "utf-8"));
      const prompt = parseFrontmatter(readFileSync(join(prompts, `${name}.prompt.md`), "utf-8"));
      expect((workflow.data["description"] ?? "").trim().length, name).toBeGreaterThan(0);
      expect((prompt.data["description"] ?? "").trim().length, name).toBeGreaterThan(0);
    }

    expect(brokenReferences(project)).toEqual([]);
    expect(brokenReferences(cursorOnly)).toEqual([]);
    expect(conflictLeftovers(join(project, "l1dder/skills"), project)).toEqual([]);
    expect(conflictLeftovers(join(repoRoot, "assets/skills-core"), repoRoot)).toEqual([]);
  });
});
