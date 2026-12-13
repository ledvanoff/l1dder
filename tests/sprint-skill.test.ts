import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const assetPath = (language: "ru" | "en", relative: string) =>
  fileURLToPath(new URL(`../assets/i18n/${language}/${relative}`, import.meta.url));
const readAsset = (language: "ru" | "en", relative: string) =>
  readFileSync(assetPath(language, relative), "utf-8");
const prose = (text: string) => text.replace(/^```[\s\S]*?^```/gm, "");

const phrases = {
  ru: {
    purpose: "## Для чего эта команда",
    step: "## ШАГ",
    defaultPath: /по умолчанию/iu,
    manualPath: "/l1-task",
    noEdits: /не меняй ни одного файла/iu,
    stops: ["⛔ СТОП №1", "⛔ СТОП №2"],
    modeRow: "| **Режим** | `/l1-sprint` |",
    resume: /пропусти[\s\S]*?✅ реализована|уже закрытые задачи/iu,
    unplannedStop: /продуктов\p{L}+ развилк|логин|вход|2FA/iu,
    greenRerun: /повторн\p{L}+[^\n]*зелён/iu,
    uatTriage: /дефект[\s\S]*?(новая возможность|новая хотелка)/iu,
    cascade6: /6 файл/iu,
  },
  en: {
    purpose: "## What this command is for",
    step: "## STEP",
    defaultPath: /default path|by default/iu,
    manualPath: "/l1-task",
    noEdits: /do not (change|modify) any file/iu,
    stops: ["⛔ STOP #1", "⛔ STOP #2"],
    modeRow: "| **Mode** | `/l1-sprint` |",
    resume: /skip[\s\S]*?✅ realized|already closed tasks/iu,
    unplannedStop: /product (decision|fork)|login|sign-?in|2FA/iu,
    greenRerun: /re-?run[^\n]*green/iu,
    uatTriage: /defect[\s\S]*?(new capability|new feature|feature request)/iu,
    cascade6: /6 files/iu,
  },
} as const;

describe.each(["ru", "en"] as const)("/l1-sprint skill (%s)", (language) => {
  const rel = "skills/l1-sprint/SKILL.md";
  const p = phrases[language];

  it("exists and explains its purpose (default path vs /l1-task manual mode) before Step 1", () => {
    expect(existsSync(assetPath(language, rel))).toBe(true);
    const text = readAsset(language, rel);
    expect(text).toMatch(/^description: ".*STOP #1.*STOP #2.*"/m);
    const purposeIdx = text.indexOf(p.purpose);
    const step1Idx = text.indexOf(`${p.step} 1:`);
    expect(purposeIdx).toBeGreaterThan(-1);
    expect(step1Idx).toBeGreaterThan(purposeIdx);
    const intro = text.slice(purposeIdx, step1Idx);
    expect(intro).toMatch(p.defaultPath);
    expect(intro).toContain(p.manualPath);
  });

  it("enforces Roadmap Gate at 1 (CURRENT) without editing files when empty or another sprint is requested", () => {
    const text = readAsset(language, rel);
    const step1Start = text.indexOf(`${p.step} 1:`);
    const step2Start = text.indexOf(`${p.step} 2:`);
    const step1 = text.slice(step1Start, step2Start);
    expect(step1).toContain("1 (CURRENT)");
    expect(step1).toMatch(p.noEdits);
    expect(step1).toContain("/l1-planning");
  });

  it("has exactly two mandatory stops: STOP #1 for E2E scenarios in SPRINT README.md and STOP #2 for Human UAT", () => {
    const text = readAsset(language, rel);
    for (const stop of p.stops) {
      expect(text).toContain(stop);
    }
    const step2Start = text.indexOf(`${p.step} 2:`);
    const step3Start = text.indexOf(`${p.step} 3:`);
    const step2 = text.slice(step2Start, step3Start);
    expect(step2).toContain("doctor-e2e-scenarios-template.md");
    expect(step2).toContain("README.md");
    expect(step2).toContain(p.stops[0]);
  });

  it("executes every TASK-NN.MM autonomously with full plan.md, summary.md, mode tag, tests, review, tracker updates, and per-task commits", () => {
    const text = readAsset(language, rel);
    const step3Start = text.indexOf(`${p.step} 3:`);
    const step4Start = text.indexOf(`${p.step} 4:`);
    const step3 = text.slice(step3Start, step4Start);
    expect(step3).toContain("plan.md");
    expect(step3).toContain("summary.md");
    expect(step3).toContain(p.modeRow);
    expect(step3).toContain("tdd");
    expect(step3).toContain("ponytail");
    expect(step3).toContain("make ci");
    expect(step3).toContain("ponytail-review");
    expect(step3).toContain("git commit");
    expect(step3).toContain("git status");
    expect(step3).toContain("git diff");
    expect(step3).toMatch(p.resume);
    expect(step3).toMatch(p.unplannedStop);
  });

  it("runs full Blocks 1-3 of TASK-NN.99 with green E2E re-run before STOP #2, triages UAT feedback, and cascades closure across 6 files only after ok", () => {
    const text = readAsset(language, rel);
    const step4Start = text.indexOf(`${p.step} 4:`);
    const tail = text.slice(step4Start);
    for (const required of [
      "TASK-NN.99",
      "make ci",
      "code-review",
      "ponytail-audit",
      "ponytail-debt",
      "diagnosing-bugs",
      "retro",
      "E2E-",
      "/l1-idea",
      p.stops[1],
    ]) {
      expect(tail).toContain(required);
    }
    expect(tail).toMatch(p.greenRerun);
    expect(tail).toMatch(p.uatTriage);
    expect(tail).toMatch(p.cascade6);
    expect(text).toMatch(language === "ru" ? /СТРОГО ЗАПРЕЩЕНО/u : /STRICTLY FORBIDDEN/u);
    expect(tail).toMatch(language === "ru" ? /КОНЕЦ ХОДА/u : /END YOUR TURN HERE/u);
  });
});

describe("RU/EN structural parity for /l1-sprint skill", () => {
  it("keeps the same step count and heading levels in RU and EN", () => {
    const ru = prose(readAsset("ru", "skills/l1-sprint/SKILL.md"));
    const en = prose(readAsset("en", "skills/l1-sprint/SKILL.md"));
    const levels = (s: string) => [...s.matchAll(/^(#+) /gm)].map((m) => m[1]?.length);
    expect(levels(en)).toEqual(levels(ru));
    expect(en.match(/^## STEP \d+:/gm)?.length).toBe(ru.match(/^## ШАГ \d+:/gm)?.length);
  });
});

describe.each(["ru", "en"] as const)("/l1-sprint in rules, glossary, l1-planning, and sprint template (%s)", (language) => {
  const p = phrases[language];

  it.each([
    "rules/00-methodology.mdc",
    "rules/20-workflow.mdc",
    "rules/40-skills-router.mdc",
    "METHODOLOGY-GLOSSARY.md",
    "skills/l1-planning/SKILL.md",
  ])("names /l1-sprint as the default path alongside /l1-task in %s", (path) => {
    const text = readAsset(language, path);
    expect(text).toContain("/l1-sprint");
    expect(text).toContain("/l1-task");
    expect(text).toMatch(p.defaultPath);
  });

  it("adds an End-to-End E2E acceptance scenarios section to sprint-template.md", () => {
    const template = readAsset(language, "templates/sprints/sprint-template.md");
    expect(template).toContain("doctor-e2e-scenarios-template.md");
    expect(template).toContain("Doctor E2E");
    expect(template).toContain("| E1 |");
  });
});

describe.each(["ru", "en"] as const)("/l1-sprint and resume guidance in docs (%s)", (language) => {
  const resumeMention = language === "ru" ? /прервал|обрыв|продолжай/iu : /interrupt|disconnect|resume/iu;

  it.each([
    "README.md",
    "METHODOLOGY.md",
    "onboarding/continue-project.md",
    "user-guide/README.md",
    "user-guide/01-QUICKSTART.md",
    "user-guide/02-FLOWS-IN-DETAIL.md",
    "user-guide/03-CHEATSHEET.md",
  ])("mentions /l1-sprint alongside /l1-task in %s", (path) => {
    const text = readAsset(language, path);
    expect(text).toContain("/l1-sprint");
    expect(text).toContain("/l1-task");
  });

  it("explains what to do if /l1-sprint is interrupted mid-sprint in 02-FLOWS-IN-DETAIL and 03-CHEATSHEET", () => {
    for (const path of ["user-guide/02-FLOWS-IN-DETAIL.md", "user-guide/03-CHEATSHEET.md"]) {
      const text = readAsset(language, path);
      expect(text).toMatch(resumeMention);
    }
  });
});

describe("/l1-sprint in root README and site files", () => {
  it.each([
    "README.md",
    "site/agents-cli.md",
    "site/en/agents-cli.md",
    "site/.vitepress/seo.mts",
  ])("mentions /l1-sprint in %s", (path) => {
    const text = readFileSync(fileURLToPath(new URL(`../${path}`, import.meta.url)), "utf-8");
    expect(text).toContain("/l1-sprint");
  });
});
