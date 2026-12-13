import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

import { buildEntryPointSummary } from "../src/agents.js";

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

const controlSkills = [
  "l1-idea",
  "l1-feature",
  "l1-planning",
  "l1-task",
  "l1-sprint",
  "l1-hotfix",
  "l1-chore",
  "l1-fast",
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
    step3: "## ШАГ 3:",
    step4: "## ШАГ 4:",
    plainHeading: "Простым языком: проблема → решение",
    problem: "Какую проблему решаем",
    solution: "Какое решение предлагаем",
    context: "## 1. Контекст и связь с идеей",
    inProgress: "🚧 реализация",
    phaseA2: "### Фаза А.2",
    phaseA3: "### Фаза А.3",
    stop1: "⛔ СТОП №1",
    stop2: "⛔ СТОП №2",
  },
  en: {
    rejected: "❌ rejected",
    cohesion: "without artificial file splitting",
    lineLimit: "line-count limit",
    gitPrecedence: "take precedence",
    doctorHeading: "## 4. Project Doctor Additions (Doctor additions)",
    zeroErrors: "0 errors; every warning is either fixed or recorded in tech debt",
    completed: "4. Completed Sprints",
    step3: "## STEP 3:",
    step4: "## STEP 4:",
    plainHeading: "Plain Language: Problem → Solution",
    problem: "What problem we are solving",
    solution: "Proposed solution (plain language)",
    context: "## 1. Context & Link to",
    inProgress: "🚧 in-progress",
    phaseA2: "### Phase A.2",
    phaseA3: "### Phase A.3",
    stop1: "⛔ STOP #1",
    stop2: "⛔ STOP #2",
  },
} as const;

function sliceBetween(text: string, start: string, end: string): string {
  const from = text.indexOf(start);
  const to = text.indexOf(end, from + start.length);
  return text.slice(from, to === -1 ? text.length : to);
}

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

  it("sends project rules to 30/40 and methodology changes to /l1-evo in the skill adapter", () => {
    const summary = buildEntryPointSummary(language, "l1dder");
    const adapter = summary.slice(summary.indexOf("## L1DDER Skill Adapter"));
    expect(adapter).toContain("l1dder/rules/30-tech-stack.mdc");
    expect(adapter).toContain("l1dder/rules/40-skills-router.mdc");
    expect(adapter).toContain("npx l1dder@latest sync");
    expect(adapter).toContain("/l1-evo");
  });

  it("requires Ask Before Commit with explicit git add and 30-tech-stack precedence in every control skill", () => {
    for (const skill of controlSkills) {
      const text = asset(language, `skills/${skill}/SKILL.md`);
      expect(text, skill).toContain("Ask Before Commit");
      expect(text, skill).toContain("git add .");
      expect(text, skill).toContain("git add -A");
      expect(text, skill).toContain("git commit -a");
      expect(text, skill).toMatch(/git add </);
      expect(text, skill).toContain("l1dder/rules/30-tech-stack.mdc");
    }
  });

  it("approves sprint task commits at STOP #1 and the close commit at STOP #2", () => {
    const sprint = asset(language, "skills/l1-sprint/SKILL.md");
    const stop1 = sliceBetween(sprint, phrase.step3.replace("3", "2"), phrase.step3);
    const afterStop2 = sprint.slice(sprint.indexOf(phrase.stop2));
    expect(stop1).toContain("Ask Before Commit");
    expect(stop1).toContain("TASK-NN.01");
    expect(stop1).toContain("git add .");
    expect(stop1).toContain("git add -A");
    expect(stop1).toContain("git commit -a");
    expect(stop1).toMatch(/git add </);
    expect(stop1).toContain("l1dder/rules/30-tech-stack.mdc");
    expect(afterStop2).toContain("Ask Before Commit");
    expect(afterStop2).toContain("TASK-NN.99");
    expect(afterStop2).toContain("git add .");
    expect(afterStop2).toContain("git add -A");
    expect(afterStop2).toMatch(/git add </);
  });

  it("explains the feature in plain language before grilling and offers a UI prototype", () => {
    const step3 = sliceBetween(
      asset(language, "skills/l1-feature/SKILL.md"),
      phrase.step3,
      phrase.step4,
    );
    const body = step3.slice(step3.indexOf("\n") + 1);
    const plainAt = body.indexOf(phrase.plainHeading);
    expect(plainAt).toBeGreaterThan(-1);
    expect(plainAt).toBeLessThan(body.indexOf("grilling"));
    expect(body).toContain("prototype/UI.md");
    expect(body.indexOf(`#### ${phrase.plainHeading}`)).toBeGreaterThan(plainAt);
  });

  it("opens the idea card with a plain-language problem and solution", () => {
    const step3 = sliceBetween(
      asset(language, "skills/l1-idea/SKILL.md"),
      phrase.step3,
      phrase.step4,
    );
    expect(step3).toContain(phrase.problem);
    expect(step3).toContain(phrase.solution);
  });

  it("puts plain-language problem and solution at the top of requirements §1", () => {
    const spec = asset(language, "templates/specs/spec-template.md");
    const section = sliceBetween(spec, phrase.context, "## 2.");
    expect(section.indexOf(phrase.problem)).toBeGreaterThan(-1);
    expect(section.indexOf(phrase.problem)).toBeLessThan(section.indexOf(phrase.solution));
  });

  it("marks requirements.md in progress when the first sprint task starts", () => {
    const phase = sliceBetween(
      asset(language, "skills/l1-task/SKILL.md"),
      phrase.phaseA2,
      phrase.phaseA3,
    );
    expect(phase).toContain("docs/specs/FEAT-NNN-<slug>/requirements.md");
    expect(phase).toContain(phrase.inProgress);
  });

  it("aligns task and sprint Doctor blocks with warnings, Doctor additions, and 30/40 vs /l1-evo", () => {
    for (const skill of ["l1-task", "l1-sprint"] as const) {
      const text = asset(language, `skills/${skill}/SKILL.md`);
      expect(text, skill).toContain(phrase.zeroErrors);
      expect(text, skill).toContain("Doctor additions");
      expect(text, skill).toContain("l1dder/rules/30-tech-stack.mdc");
      expect(text, skill).toContain("l1dder/rules/40-skills-router.mdc");
      expect(text, skill).toContain("npx l1dder@latest sync");
      expect(text, skill).toContain("/l1-evo");
      expect(text, skill).not.toContain("l1dder/rules/*.mdc");
    }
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
