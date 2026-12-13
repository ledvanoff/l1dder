import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const asset = (language: "ru" | "en", path: string) =>
  readFileSync(fileURLToPath(new URL(`../assets/i18n/${language}/${path}`, import.meta.url)), "utf-8");

const lineCount = (text: string) => text.split("\n").length - (text.endsWith("\n") ? 1 : 0);

const flowSkills = [
  "l1-onboard",
  "l1-idea",
  "l1-feature",
  "l1-planning",
  "l1-sprint",
  "l1-task",
  "l1-hotfix",
  "l1-chore",
  "l1-fast",
  "l1-evo",
] as const;

const phrases = {
  ru: {
    rejected: "❌ отклонена",
    cohesion: "без искусственного дробления",
    lineLimit: "лимита строк",
    gitPrecedence: "имеют приоритет",
    doctorHeading: "## 4. Дополнительные проверки проекта (Doctor additions)",
    zeroErrors: "0 ошибок; каждое предупреждение устранено или записано в техдолг",
    completed: "4. Завершённые спринты",
  },
  en: {
    rejected: "❌ rejected",
    cohesion: "without artificial file splitting",
    lineLimit: "line-count limit",
    gitPrecedence: "take precedence",
    doctorHeading: "## 4. Project Doctor Additions (Doctor additions)",
    zeroErrors: "0 errors; every warning is either fixed or recorded in tech debt",
    completed: "4. Completed Sprints",
  },
} as const;

function walk(dir: string): string[] {
  const found: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) found.push(...walk(full));
    else found.push(full);
  }
  return found;
}

describe.each(["ru", "en"] as const)("workflow hygiene (%s)", (language) => {
  const phrase = phrases[language];

  it("keeps 20-workflow under 110 lines with Roadmap Gate, statuses, and all 10 skill paths", () => {
    const workflow = asset(language, "rules/20-workflow.mdc");
    expect(workflow.startsWith("---\n")).toBe(true);
    expect(workflow).toContain("alwaysApply: true");
    expect(lineCount(workflow)).toBeLessThan(110);
    expect(workflow).toContain("Roadmap Gate");
    expect(workflow).toContain("`P0` | `P1` | `P2` | `P3`");
    for (const entity of ["IDEA-NNN", "FEAT-NNN", "SPRINT-NN", "TASK-NN.MM", "HOTFIX-NNN", "CHORE-NNN"]) {
      expect(workflow).toContain(`**\`${entity}\`**`);
    }
    const statusRows = workflow
      .split("\n")
      .filter((line) => line.startsWith("| **`SPRINT-NN`**") || line.startsWith("| **`TASK-NN.MM`**"));
    expect(statusRows).toHaveLength(2);
    for (const row of statusRows) expect(row).toContain(phrase.rejected);
    for (const skill of flowSkills) {
      expect(workflow).toContain(`l1dder/skills/${skill}/SKILL.md`);
    }
  });

  it("states module cohesion and Git precedence of 30-tech-stack in 10-conventions", () => {
    const conventions = asset(language, "rules/10-conventions.mdc");
    expect(conventions).toContain(phrase.cohesion);
    expect(conventions).toContain(phrase.lineLimit);
    const git = conventions.slice(conventions.search(/^## \d+\. .*(Git|Git Conventions)/m));
    expect(git).toContain("l1dder/rules/30-tech-stack.mdc");
    expect(git).toContain(phrase.gitPrecedence);
  });

  it("lists project Doctor additions in the 30-tech-stack template", () => {
    expect(asset(language, "rules/30-tech-stack.mdc")).toContain(phrase.doctorHeading);
  });

  it("points Doctor Checklist at Doctor additions, warnings, project rules, and the completed-sprints table", () => {
    const checklist = asset(language, "templates/tasks/doctor-checklist-template.md");
    expect(checklist).toContain("Doctor additions");
    expect(checklist).toContain("l1dder/rules/30-tech-stack.mdc");
    expect(checklist).toContain(phrase.zeroErrors);
    expect(checklist).toContain("l1dder/rules/40-skills-router.mdc");
    expect(checklist).toContain("npx l1dder@latest sync");
    expect(checklist).toContain("/l1-evo");
    expect(checklist).toContain(phrase.completed);
  });

  it("sends project rules to 30/40 and methodology changes to /l1-evo in retro", () => {
    const retro = asset(language, "skills/retro/SKILL.md");
    expect(retro).toContain("l1dder/rules/30-tech-stack.mdc");
    expect(retro).toContain("l1dder/rules/40-skills-router.mdc");
    expect(retro).toContain("npx l1dder@latest sync");
    expect(retro).toContain("/l1-evo");
    expect(retro).not.toContain(
      "Reserve `l1dder/rules/10-conventions.mdc` and `l1dder/rules/30-tech-stack.mdc`",
    );
  });
});

describe("bare npx l1dder sync", () => {
  it("is absent from active rules, skills, templates, guides, and methodology docs", () => {
    const roots = ["rules", "skills", "templates", "user-guide", "onboarding"];
    const named = ["METHODOLOGY.md", "METHODOLOGY-GLOSSARY.md", "README.md"];
    const hits: string[] = [];
    for (const language of ["ru", "en"] as const) {
      const base = fileURLToPath(new URL(`../assets/i18n/${language}/`, import.meta.url));
      const files = [
        ...roots.flatMap((root) => walk(join(base, root))),
        ...named.map((name) => join(base, name)),
      ];
      for (const file of files) {
        if (readFileSync(file, "utf-8").includes("npx l1dder sync")) hits.push(file);
      }
    }
    expect(hits).toEqual([]);
  });
});
