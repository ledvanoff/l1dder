import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const assetPath = (language: "ru" | "en", relative: string) =>
  fileURLToPath(new URL(`../assets/i18n/${language}/${relative}`, import.meta.url));
const readAsset = (language: "ru" | "en", relative: string) =>
  readFileSync(assetPath(language, relative), "utf-8");
const prose = (text: string) => text.replace(/^```[\s\S]*?^```/gm, "");
const headingLevels = (text: string) =>
  [...prose(text).matchAll(/^(#+) /gm)].map((match) => match[1]?.length);

describe.each([
  {
    lang: "ru" as const,
    defectsHeading: "## Найденные дефекты",
    greenRerun: /повторн\p{L}+[^\n]*зелён/iu,
    loginGuard: /вход|логин|2FA/iu,
    uatDefectVsFeature: /дефект[\s\S]*?(новая возможность|новая хотелка)/iu,
    stop1: "⛔ **СТОП №1",
    stop2: "⛔ **СТОП №2",
  },
  {
    lang: "en" as const,
    defectsHeading: "## Found Defects",
    greenRerun: /re-?run[^\n]*green/iu,
    loginGuard: /login|sign-?in|2FA/iu,
    uatDefectVsFeature: /defect[\s\S]*?(new capability|new feature|feature request)/iu,
    stop1: "⛔ **STOP #1",
    stop2: "⛔ **STOP #2",
  },
])("Doctor E2E templates and l1-task Branch B ($lang)", (cfg) => {
  const scenariosRel = "templates/tasks/doctor-e2e-scenarios-template.md";
  const checklistRel = "templates/tasks/doctor-checklist-template.md";
  const taskSkillRel = "skills/l1-task/SKILL.md";

  it("ships doctor-e2e-scenarios-template.md with scenario table and concrete worked examples", () => {
    expect(existsSync(assetPath(cfg.lang, scenariosRel))).toBe(true);
    const content = readAsset(cfg.lang, scenariosRel);
    expect(content).toContain("| E1 |");
    expect(content).toContain("| E2 |");
    expect(content).toContain("E2E-");
    expect(content).toMatch(/US-\d/);
  });

  it("updates doctor-checklist-template.md with end-to-end E2E, Found Defects table, login guard, and E2E- prefix", () => {
    const checklist = readAsset(cfg.lang, checklistRel);
    expect(checklist).toContain("doctor-e2e-scenarios-template.md");
    expect(checklist).toContain("E2E-");
    expect(checklist).toMatch(cfg.greenRerun);
    expect(checklist).toMatch(cfg.loginGuard);
    expect(checklist).toContain(cfg.defectsHeading);
    expect(checklist).toContain("RED → GREEN");
  });

  it("updates l1-task Branch B to approve E2E scenarios at STOP #1, require green re-run before UAT, and triage UAT feedback", () => {
    const skill = readAsset(cfg.lang, taskSkillRel);
    const branchBIndex = Math.max(skill.indexOf("## ВЕТКА Б"), skill.indexOf("## BRANCH B"));
    expect(branchBIndex).toBeGreaterThan(-1);
    const branchB = skill.slice(branchBIndex);

    expect(branchB).toContain("doctor-e2e-scenarios-template.md");
    expect(branchB).toContain(cfg.stop1);
    expect(branchB).toContain(cfg.stop2);
    expect(branchB).toMatch(cfg.greenRerun);
    expect(branchB).toMatch(cfg.loginGuard);
    expect(branchB).toMatch(cfg.uatDefectVsFeature);
    expect(branchB).toContain("/l1-idea");
  });
});

describe("RU/EN structural parity for Doctor E2E templates", () => {
  it("keeps the same heading levels in doctor-e2e-scenarios-template.md", () => {
    expect(headingLevels(readAsset("en", "templates/tasks/doctor-e2e-scenarios-template.md"))).toEqual(
      headingLevels(readAsset("ru", "templates/tasks/doctor-e2e-scenarios-template.md")),
    );
  });

  it("keeps the same heading levels in doctor-checklist-template.md", () => {
    expect(headingLevels(readAsset("en", "templates/tasks/doctor-checklist-template.md"))).toEqual(
      headingLevels(readAsset("ru", "templates/tasks/doctor-checklist-template.md")),
    );
  });
});
