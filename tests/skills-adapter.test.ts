import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";

import { buildEntryPointSummary, renderAgentFilesMap } from "../src/agents.js";
import { SUPPORTED_AGENTS, type Language } from "../src/types.js";

const ENTRY_FILES = [
  "AGENTS.md",
  "CLAUDE.md",
  ".windsurf/rules/l1dder.md",
  ".github/copilot-instructions.md",
  ".clinerules/l1dder.md",
  ".roo/rules/l1dder.md",
] as const;

/** Literals from FEAT-009 US-1 / the adapter template. Independent of the implementation. */
const SHARED_MARKERS = [
  "## L1DDER Skill Adapter",
  "**Tracker:**",
  "`docs/backlog.md`",
  "`FEAT-NNN`",
  "`TASK-NN.MM`",
  "`HOTFIX-NNN`",
  "`CHORE-NNN`",
  "**Specs:**",
  "`docs/specs/FEAT-NNN-<slug>/{requirements,design,tasks}.md`",
  "**Domain Glossary:**",
  "`GLOSSARY.md`",
  "**ADRs:**",
  "`docs/adrs/ADR-NNNN-<slug>.md`",
  "**Standards:**",
  "**Retro target:**",
  "`npx l1dder@latest sync`",
  "`/l1-evo`",
  "**Debt scan (`ponytail-debt`):**",
  "`docs/`",
  "`.cursor/`",
  "`.claude/`",
  "`.agents/`",
] as const;

function adapterBlock(summary: string): string {
  const start = summary.indexOf("## L1DDER Skill Adapter");
  if (start === -1) return "";
  const rest = summary.slice(start);
  const next = rest.indexOf("\n## ", 1);
  return (next === -1 ? rest : rest.slice(0, next)).trim();
}

function rootedPaths(rootDir: string): readonly string[] {
  return [
    `\`${rootDir}/METHODOLOGY-GLOSSARY.md\``,
    `\`${rootDir}/templates/adrs/\``,
    `\`${rootDir}/rules/10-conventions.mdc\``,
    `\`${rootDir}/rules/30-tech-stack.mdc\``,
    `\`${rootDir}/rules/40-skills-router.mdc\``,
    `\`${rootDir}/\``,
  ];
}

const tempDirs: string[] = [];

afterEach(() => {
  for (const dir of tempDirs.splice(0)) {
    rmSync(dir, { recursive: true, force: true });
  }
});

describe.each(["ru", "en"] as const)("Seam 1 — L1DDER Skill Adapter (%s)", (language: Language) => {
  it("puts all 7 mappings in a 9-line adapter block with rootDir substituted", () => {
    const block = adapterBlock(buildEntryPointSummary(language, "l1dder"));
    expect(block.split("\n")).toHaveLength(9);
    for (const marker of SHARED_MARKERS) expect(block).toContain(marker);
    for (const path of rootedPaths("l1dder")) expect(block).toContain(path);
  });

  it("substitutes a custom rootDir and does not leak a hardcoded l1dder/ path", () => {
    const block = adapterBlock(buildEntryPointSummary(language, ".l1dder"));
    expect(block.split("\n")).toHaveLength(9);
    for (const path of rootedPaths(".l1dder")) expect(block).toContain(path);
    expect(block.replaceAll(".l1dder/", "")).not.toContain("l1dder/");
  });
});

describe.each(["ru", "en"] as const)("Seam 1 — adapter lands in every agent entry file (%s)", (language: Language) => {
  it("renders the adapter and all 7 mappings into the 6 entry and rules files", () => {
    const projectDir = mkdtempSync(join(tmpdir(), "l1dder-adapter-"));
    tempDirs.push(projectDir);
    const rendered = renderAgentFilesMap({
      projectDir,
      rootDir: "l1dder",
      language,
      agents: SUPPORTED_AGENTS,
    });

    for (const file of ENTRY_FILES) {
      const content = rendered.get(file) ?? "";
      const block = adapterBlock(content);
      expect(block, file).not.toBe("");
      for (const marker of SHARED_MARKERS) expect(block, file).toContain(marker);
      for (const path of rootedPaths("l1dder")) expect(block, file).toContain(path);
    }
  });
});
