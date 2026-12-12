import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";

import type { AgentId, Language } from "./types.js";

export const L1DDER_MARKER_BEGIN = "<!-- l1dder:begin -->";
export const L1DDER_MARKER_END = "<!-- l1dder:end -->";

export type AgentSyncScope = "all" | "skills-only";

/**
 * Skills that are explicitly invoked by the human via `/command` in chat
 * (used for Windsurf `.windsurf/workflows/` and GitHub Copilot `.github/prompts/`).
 */
const USER_INVOKED_COMMAND_SKILLS: ReadonlySet<string> = new Set([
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
  "ponytail",
  "ponytail-review",
  "ponytail-audit",
  "ponytail-debt",
  "retro",
]);

/**
 * Legacy v0.2.x command/skill names that must be pruned on sync/update so they
 * never pollute the editor `/` menu.
 */
const LEGACY_V02_SKILL_NAMES: readonly string[] = [
  "l1dder",
  "l1dder-feature",
  "l1dder-task",
  "l1dder-sprint",
  "l1dder-hotfix",
  "l1dder-stuck",
  "l1dder-done",
];

const ALL_SKILL_DIRS: readonly string[] = [
  ".cursor/skills",
  ".claude/skills",
  ".agents/skills",
];

export interface ParsedFrontmatter {
  readonly data: Readonly<Record<string, string>>;
  readonly body: string;
}

/**
 * Parse YAML frontmatter from a Markdown/MDC file (supports single-line scalars
 * as well as multi-line folded `>` or literal `|` blocks).
 */
export function parseFrontmatter(markdown: string): ParsedFrontmatter {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(markdown);
  if (!match?.[1]) return { data: {}, body: markdown };

  const data: Record<string, string> = {};
  const lines = match[1].split(/\r?\n/);
  let currentKey: string | null = null;
  let blockLines: string[] = [];

  const flushBlock = (): void => {
    if (currentKey !== null && blockLines.length > 0) {
      data[currentKey] = blockLines.join(" ").replace(/\s+/gu, " ").trim();
    }
    currentKey = null;
    blockLines = [];
  };

  for (const line of lines) {
    if (/^\s+/u.test(line) && currentKey !== null) {
      blockLines.push(line.trim());
      continue;
    }

    flushBlock();

    const colon = line.indexOf(":");
    if (colon <= 0) continue;
    const key = line.slice(0, colon).trim();
    let value = line.slice(colon + 1).trim();

    if (value === ">" || value === ">-" || value === "|" || value === "|-") {
      currentKey = key;
      blockLines = [];
      continue;
    }

    if (
      (value.startsWith('"') && value.endsWith('"') && value.length >= 2) ||
      (value.startsWith("'") && value.endsWith("'") && value.length >= 2)
    ) {
      value = value.slice(1, -1);
    }
    if (key.length > 0) data[key] = value;
  }

  flushBlock();

  return { data, body: markdown.slice(match[0].length) };
}

/**
 * Merge a managed marker block (`<!-- l1dder:begin --> ... <!-- l1dder:end -->`)
 * into an existing markdown file without destroying user-written content outside the markers.
 */
export function mergeMarkerBlock(existing: string | null, innerContent: string): string {
  const normalizedInner = innerContent.endsWith("\n") ? innerContent : `${innerContent}\n`;
  const block = `${L1DDER_MARKER_BEGIN}\n${normalizedInner}${L1DDER_MARKER_END}\n`;

  if (existing === null || existing.trim().length === 0) {
    return block;
  }

  const beginIdx = existing.indexOf(L1DDER_MARKER_BEGIN);
  const endIdx = existing.indexOf(L1DDER_MARKER_END);
  if (beginIdx !== -1 && endIdx > beginIdx) {
    const before = existing.slice(0, beginIdx);
    let after = existing.slice(endIdx + L1DDER_MARKER_END.length);
    if (after.startsWith("\r\n")) after = after.slice(2);
    else if (after.startsWith("\n")) after = after.slice(1);
    return `${before}${block}${after}`;
  }

  const trimmed = existing.endsWith("\n") ? existing : `${existing}\n`;
  return `${trimmed}\n${block}`;
}

interface RuleDoc {
  readonly fileName: string;
  readonly baseName: string;
  readonly rawContent: string;
  readonly description: string;
  readonly body: string;
}

interface SkillDoc {
  readonly name: string;
  readonly rawContent: string;
  readonly description: string;
  readonly argumentHint: string | undefined;
  readonly body: string;
  readonly companionFiles: ReadonlyArray<{ readonly fileName: string; readonly content: string }>;
}

/** Every file next to `SKILL.md`, nested folders included (e.g. `scripts/x.sh`), as paths relative to the skill. */
function listCompanionFiles(dir: string, prefix = ""): Array<{ fileName: string; content: string }> {
  return readdirSync(dir)
    .sort()
    .flatMap((entry) => {
      if (entry === ".DS_Store" || (prefix === "" && entry === "SKILL.md")) return [];
      const path = join(dir, entry);
      const fileName = `${prefix}${entry}`;
      if (statSync(path).isDirectory()) return listCompanionFiles(path, `${fileName}/`);
      return [{ fileName, content: readFileSync(path, "utf-8") }];
    });
}

function loadProjectRulesAndSkills(projectDir: string, rootDir: string): {
  rules: readonly RuleDoc[];
  skills: readonly SkillDoc[];
} {
  const rulesDir = join(projectDir, rootDir, "rules");
  const skillsDir = join(projectDir, rootDir, "skills");

  const rules: RuleDoc[] = [];
  if (existsSync(rulesDir)) {
    for (const entry of readdirSync(rulesDir).sort()) {
      if (!entry.endsWith(".mdc") && !entry.endsWith(".md")) continue;
      const rawContent = readFileSync(join(rulesDir, entry), "utf-8");
      const parsed = parseFrontmatter(rawContent);
      rules.push({
        fileName: entry,
        baseName: entry.replace(/\.(mdc|md)$/u, ""),
        rawContent,
        description: parsed.data["description"] ?? "L1DDER Rule",
        body: parsed.body.trimStart(),
      });
    }
  }

  const skills: SkillDoc[] = [];
  if (existsSync(skillsDir)) {
    for (const entry of readdirSync(skillsDir).sort()) {
      const skillFolder = join(skillsDir, entry);
      if (!existsSync(skillFolder) || !statSync(skillFolder).isDirectory()) continue;
      const skillFile = join(skillFolder, "SKILL.md");
      if (!existsSync(skillFile) || !statSync(skillFile).isFile()) continue;

      const rawContent = readFileSync(skillFile, "utf-8");
      const parsed = parseFrontmatter(rawContent);

      const companionFiles = listCompanionFiles(skillFolder);

      skills.push({
        name: entry,
        rawContent,
        description: (parsed.data["description"] ?? `L1DDER skill ${entry}`).replace(/^>\s*/u, ""),
        argumentHint: parsed.data["argument-hint"],
        body: parsed.body.trimStart(),
        companionFiles,
      });
    }
  }

  return { rules, skills };
}

/**
 * Build concise entry-point summary for `AGENTS.md` / `CLAUDE.md` / `.github/copilot-instructions.md`.
 */
export function buildEntryPointSummary(lang: Language, rootDir: string): string {
  if (lang === "ru") {
    return [
      `# Методология проекта: L1DDER (\`${rootDir}/\`)`,
      "",
      `Этот проект работает по Spec-Driven & Roadmap-Gated методологии **L1DDER**. Все правила, шаблоны, манифест скиллов (\`${rootDir}/skills.json\`) и скиллы находятся в папке \`${rootDir}/\`.`,
      "",
      "## Железные правила для любого ИИ-агента (Cursor, Claude Code, Codex и др.)",
      "1. **Roadmap Gate:** Запрещено брать в работу (`/l1-sprint` или `/l1-task`) фичу или задачу, которая не стоит на строке `1 (CURRENT)` в `docs/roadmap.md` (исключения: `/l1-hotfix` для срочного бага, `/l1-chore` для правок самого проекта, которые не меняют продукт, и `/l1-fast` для небольшой фичи — вызывает строго только человек, агенту по своей инициативе запускать запрещено, и только когда позиция `1 (CURRENT)` пуста).",
      "2. **Правило двух СТОПов:** В `/l1-sprint` (путь по умолчанию после `/l1-planning`) две остановки на спринт: утверждение сквозных E2E-сценариев (`⛔ СТОП №1`) и финальная приёмка Human UAT (`⛔ СТОП №2`), а задачи `TASK-NN.01..K` идут автономно с полными `plan.md`/`summary.md`. В `/l1-task` («на ручнике») две остановки на каждой задаче: после `plan.md` и после DoD. В `/l1-fast` обе остановки в чате: до кода и после всех проверок.",
      "3. **Сквозная цепочка ID (`ID Passport`):** Каждый документ хранит все родительские ID: `IDEA-NNN` (`docs/ideas.md`) → `FEAT-NNN` (`docs/backlog.md` + `docs/specs/FEAT-NNN-<slug>/`) → `SPRINT-NN` (`docs/roadmap.md` + `docs/sprints/SPRINT-NN-<slug>/`) → `TASK-NN.MM` (и обязательный финал спринта `TASK-NN.99` Doctor Checklist).",
      "",
      "## Управляющие слэш-команды (при вызове `/l1-*` или `$l1-*` читай соответствующий `SKILL.md`)",
      `- \`/l1-onboard\` (\`$l1-onboard\`) → \`${rootDir}/skills/l1-onboard/SKILL.md\` (старт проекта по этапам: концепт в \`docs/concept/\`, затем стек в \`30-tech-stack.mdc\` и \`${rootDir}/skills.json\`)`,
      `- \`/l1-idea\` (\`$l1-idea\`) → \`${rootDir}/skills/l1-idea/SKILL.md\` (брейншторм идеи и запись \`IDEA-NNN\` в \`docs/ideas.md\`)`,
      `- \`/l1-feature\` (\`$l1-feature\`) → \`${rootDir}/skills/l1-feature/SKILL.md\` (спека \`docs/specs/FEAT-NNN-<slug>/\` и нарезка в \`docs/backlog.md\`)`,
      `- \`/l1-planning\` (\`$l1-planning\`) → \`${rootDir}/skills/l1-planning/SKILL.md\` (планирование \`docs/roadmap.md\`, создание \`SPRINT-NN\` и отклонение текущего спринта с откатом)`,
      `- \`/l1-sprint\` (\`$l1-sprint\`) → \`${rootDir}/skills/l1-sprint/SKILL.md\` (путь по умолчанию после \`/l1-planning\`: автономный прогон всего \`SPRINT-NN\` от утверждения E2E-сценариев до Human UAT на \`TASK-NN.99\`)`,
      `- \`/l1-task\` (\`$l1-task\`) → \`${rootDir}/skills/l1-task/SKILL.md\` (режим «на ручнике»: пошаговое выполнение одной задачи \`TASK-NN.MM\` и финального \`TASK-NN.99\` Doctor Checklist)`,
      `- \`/l1-hotfix\` (\`$l1-hotfix\`) → \`${rootDir}/skills/l1-hotfix/SKILL.md\` (срочный багфикс \`RED → GREEN\` и запись \`HOTFIX-NNN\`)`,
      `- \`/l1-chore\` (\`$l1-chore\`) → \`${rootDir}/skills/l1-chore/SKILL.md\` (правки самого проекта, а не продукта: правила git, CI, библиотеки, \`Makefile\`, правила агента; запись \`CHORE-NNN\`)`,
      `- \`/l1-fast\` (\`$l1-fast\`) → \`${rootDir}/skills/l1-fast/SKILL.md\` (вызывает строго человек, агенту запрещено: небольшая фича продукта без начатого спринта — две остановки «ок», полная проверка до приёмки, документы с пометкой \`режим: /l1-fast\` после кода)`,
      `- \`/l1-evo\` (\`$l1-evo\`) → \`${rootDir}/skills/l1-evo/SKILL.md\` (эволюция методологии и обновление \`HANDOFF.md\`)`,
      "",
      "## Обновление фреймворка и скиллов по просьбе пользователя",
      "- Если пользователь просит **«обнови l1dder»** (весь фреймворк): запусти `npx l1dder@latest update`. Если CLI остановится из-за `BREAKING CHANGES`, покажи список ломающих изменений пользователю, дождись его «да» / «ок» и только после этого запусти `npx l1dder@latest update --yes`. После обновления обязательно выполни шаги из блока «🤖 Инструкция для ИИ-агента после обновления» в выводе CLI и сообщи пользователю, что сделано.",
      "- Если пользователь просит **«обнови только скиллы l1dder»**: запусти `npx l1dder@latest update --skills` и так же выполни блок 🤖 из вывода.",
      "- Если пользователь просит добавить сторонний скилл: запусти `npx l1dder skills add <owner/repo> --skill <name>`.",
      "",
      "## Обязательные правила и манифест скиллов",
      `- \`${rootDir}/skills.json\` — манифест скиллов (\`l1dder\`, \`core\`: \`ponytail\` + \`mattpocock/skills\`, и \`stack\`)`,
      `- \`${rootDir}/rules/00-methodology.mdc\` — стандарт сквозных ID и структура \`docs/\``,
      `- \`${rootDir}/rules/10-conventions.mdc\` — дисциплина кода (\`ponytail\`, \`codebase-design\`, \`tdd\`, \`diagnosing-bugs\`)`,
      `- \`${rootDir}/rules/20-workflow.mdc\` — пошаговые алгоритмы цепочек и статусы`,
      `- \`${rootDir}/rules/30-tech-stack.mdc\` — технологический стек проекта и команды \`Makefile\``,
      `- \`${rootDir}/rules/40-skills-router.mdc\` — маршрутизатор скиллов`,
    ].join("\n");
  }

  return [
    `# Project Methodology: L1DDER (\`${rootDir}/\`)`,
    "",
    `This repository uses the **L1DDER** Spec-Driven & Roadmap-Gated AI development framework. Canonical rules, templates, skills manifest (\`${rootDir}/skills.json\`), and skills live in \`${rootDir}/\`.`,
    "",
    "## Core Guardrails for Every AI Agent (Cursor, Claude Code, Codex, etc.)",
    "1. **Roadmap Gate:** Never start `/l1-sprint` or `/l1-task` for any feature or task that is not at row `1 (CURRENT)` in `docs/roadmap.md` (exceptions: `/l1-hotfix` for an urgent bug, `/l1-chore` for changes to the project itself that leave the product unchanged, and `/l1-fast` for a small feature — strictly human-invoked, forbidden for the agent on its own initiative, and only while position `1 (CURRENT)` is empty).",
    "2. **Two-Approval Rule:** In `/l1-sprint` (default path after `/l1-planning`), there are two stops per sprint: approving end-to-end E2E scenarios (`⛔ STOP #1`) and final Human UAT (`⛔ STOP #2`), while tasks `TASK-NN.01..K` run autonomously with full `plan.md`/`summary.md`. In `/l1-task` (manual mode), there are two stops per task: after `plan.md` and after DoD self-check. In `/l1-fast`, both stops happen in chat before code and after every check.",
    "3. **End-to-End ID Chain (`ID Passport`):** Every document stores all parent IDs: `IDEA-NNN` (`docs/ideas.md`) → `FEAT-NNN` (`docs/backlog.md` + `docs/specs/FEAT-NNN-<slug>/`) → `SPRINT-NN` (`docs/roadmap.md` + `docs/sprints/SPRINT-NN-<slug>/`) → `TASK-NN.MM` (and mandatory sprint finale `TASK-NN.99` Doctor Checklist).",
    "",
    "## Control Slash Commands (when invoked as `/l1-*` or `$l1-*`, read the corresponding `SKILL.md`)",
    `- \`/l1-onboard\` (\`$l1-onboard\`) → \`${rootDir}/skills/l1-onboard/SKILL.md\` (stage-by-stage project onboarding: the concept in \`docs/concept/\`, then the stack in \`30-tech-stack.mdc\` & \`${rootDir}/skills.json\`)`,
    `- \`/l1-idea\` (\`$l1-idea\`) → \`${rootDir}/skills/l1-idea/SKILL.md\` (refine idea & record \`IDEA-NNN\` in \`docs/ideas.md\`)`,
    `- \`/l1-feature\` (\`$l1-feature\`) → \`${rootDir}/skills/l1-feature/SKILL.md\` (create spec \`docs/specs/FEAT-NNN-<slug>/\` & slice into \`docs/backlog.md\`)`,
    `- \`/l1-planning\` (\`$l1-planning\`) → \`${rootDir}/skills/l1-planning/SKILL.md\` (schedule \`docs/roadmap.md\`, create \`SPRINT-NN\`, or reject the current sprint with rollback)`,
    `- \`/l1-sprint\` (\`$l1-sprint\`) → \`${rootDir}/skills/l1-sprint/SKILL.md\` (default path after \`/l1-planning\`: autonomous execution of \`SPRINT-NN\` from E2E scenario approval to Human UAT on \`TASK-NN.99\`)`,
    `- \`/l1-task\` (\`$l1-task\`) → \`${rootDir}/skills/l1-task/SKILL.md\` (manual mode: step-by-step execution of one task \`TASK-NN.MM\` & final \`TASK-NN.99\` Doctor Checklist)`,
    `- \`/l1-hotfix\` (\`$l1-hotfix\`) → \`${rootDir}/skills/l1-hotfix/SKILL.md\` (urgent bug fix \`RED → GREEN\` & log \`HOTFIX-NNN\`)`,
    `- \`/l1-chore\` (\`$l1-chore\`) → \`${rootDir}/skills/l1-chore/SKILL.md\` (changes to the project itself, not the product: git rules, CI, libraries, \`Makefile\`, agent rules; log \`CHORE-NNN\`)`,
    `- \`/l1-fast\` (\`$l1-fast\`) → \`${rootDir}/skills/l1-fast/SKILL.md\` (strictly human-invoked, forbidden for the agent: a small product feature when no sprint is in progress — two "ok" stops, full verification before acceptance, documents marked \`mode: /l1-fast\` after the code)`,
    `- \`/l1-evo\` (\`$l1-evo\`) → \`${rootDir}/skills/l1-evo/SKILL.md\` (evolve methodology & update \`HANDOFF.md\`)`,
    "",
    "## Agent-Assisted Framework & Skills Updates",
    "- If the user asks to **\"update l1dder\"** (entire framework): run `npx l1dder@latest update`. If the CLI stops due to `BREAKING CHANGES`, show the breaking changes list to the user, wait for their explicit \"yes\" / \"ok\", and only then run `npx l1dder@latest update --yes`. After the update, always carry out the steps from the \"🤖 AI Agent Instruction after updating\" block in the CLI output and tell the user what was done.",
    "- If the user asks to **\"update only l1dder skills\"**: run `npx l1dder@latest update --skills` and carry out the 🤖 block from its output the same way.",
    "- If the user asks to add a stack skill: run `npx l1dder skills add <owner/repo> --skill <name>`.",
    "",
    "## Mandatory Rules & Skills Manifest",
    `- \`${rootDir}/skills.json\` — skills manifest (\`l1dder\`, \`core\`: \`ponytail\` + \`mattpocock/skills\`, and \`stack\`)`,
    `- \`${rootDir}/rules/00-methodology.mdc\` — ID standard & \`docs/\` layout`,
    `- \`${rootDir}/rules/10-conventions.mdc\` — code discipline (\`ponytail\`, \`codebase-design\`, \`tdd\`, \`diagnosing-bugs\`)`,
    `- \`${rootDir}/rules/20-workflow.mdc\` — step-by-step workflows & status models`,
    `- \`${rootDir}/rules/30-tech-stack.mdc\` — project tech stack & \`Makefile\` commands`,
    `- \`${rootDir}/rules/40-skills-router.mdc\` — skills router`,
  ].join("\n");
}

/**
 * Resolve the skills folders the selected agents read from. `<rootDir>/skills/` is the single
 * source of truth and these folders hold plain copies of it (symlinks break on Windows and in
 * mixed Mac + Windows repositories):
 *
 * - `codex` / `opencode` → `.agents/skills` (Claude Code does not read it).
 * - `claude` → `.claude/skills` (Codex does not read it).
 * - `cursor` → always reads `.agents/skills`, and `.claude/skills` only with Third-Party Imports
 *   enabled, without showing duplicates. So `cursor` + `claude` also gets `.agents/skills`, and
 *   `.cursor/skills` appears only when Cursor is the only agent with a skills folder.
 *
 * Windsurf, Copilot and Cline get converted formats and have no skills folder here.
 */
export function resolveSkillDirs(selected: ReadonlySet<AgentId>): readonly string[] {
  const dirs: string[] = [];
  const cursorWithClaude = selected.has("cursor") && selected.has("claude");
  if (selected.has("codex") || selected.has("opencode") || cursorWithClaude) {
    dirs.push(".agents/skills");
  }
  if (selected.has("claude")) {
    dirs.push(".claude/skills");
  }
  if (dirs.length === 0 && selected.has("cursor")) {
    dirs.push(".cursor/skills");
  }
  return dirs;
}

function addSkillFolderToMap(
  outMap: Map<string, string>,
  baseSkillsDir: string,
  skill: SkillDoc,
): void {
  const mainContent = skill.rawContent.endsWith("\n") ? skill.rawContent : `${skill.rawContent}\n`;
  outMap.set(`${baseSkillsDir}/${skill.name}/SKILL.md`, mainContent);
  for (const companion of skill.companionFiles) {
    const compContent = companion.content.endsWith("\n")
      ? companion.content
      : `${companion.content}\n`;
    outMap.set(`${baseSkillsDir}/${skill.name}/${companion.fileName}`, compContent);
  }
}

function addMergedMarkerFileToMap(
  projectDir: string,
  outMap: Map<string, string>,
  relPath: string,
  innerContent: string,
): void {
  const absPath = join(projectDir, relPath);
  const existing = existsSync(absPath) ? readFileSync(absPath, "utf-8") : null;
  const next = mergeMarkerBlock(existing, innerContent);
  outMap.set(relPath, next);
}

/**
 * Pure computation of agent files (`relPath -> content`) for the selected AI agents.
 * Skills go only into the folders from `resolveSkillDirs`; `.opencode/commands` and
 * `.claude/commands` are never generated.
 */
export function renderAgentFilesMap(options: {
  readonly projectDir: string;
  readonly rootDir: string;
  readonly language: Language;
  readonly agents: readonly AgentId[];
  readonly scope?: AgentSyncScope | undefined;
}): ReadonlyMap<string, string> {
  const { projectDir, rootDir, language, agents, scope = "all" } = options;
  const selected = new Set(agents);
  const outMap = new Map<string, string>();

  if (selected.size === 0) return outMap;

  const { rules, skills } = loadProjectRulesAndSkills(projectDir, rootDir);
  const includeRules = scope === "all";
  const entrySummary = buildEntryPointSummary(language, rootDir);
  const combinedRulesDoc = buildCombinedRulesMarkdown(entrySummary, rules);
  const commandSkills = skills.filter((s) => USER_INVOKED_COMMAND_SKILLS.has(s.name));

  // 1. Universal AGENTS.md (used by Cursor, OpenAI Codex, OpenCode, Windsurf, Cline)
  if (
    includeRules &&
    (selected.has("cursor") ||
      selected.has("codex") ||
      selected.has("opencode") ||
      selected.has("windsurf") ||
      selected.has("cline"))
  ) {
    addMergedMarkerFileToMap(projectDir, outMap, "AGENTS.md", entrySummary);
  }

  // 2. Cursor rules (.cursor/rules/l1dder/*.mdc)
  if (selected.has("cursor") && includeRules) {
    for (const rule of rules) {
      const text = rule.rawContent.endsWith("\n") ? rule.rawContent : `${rule.rawContent}\n`;
      outMap.set(`.cursor/rules/l1dder/${rule.fileName}`, text);
    }
  }

  // 3. Claude Code rules (CLAUDE.md + .claude/rules/l1dder/*.md)
  if (selected.has("claude") && includeRules) {
    addMergedMarkerFileToMap(projectDir, outMap, "CLAUDE.md", entrySummary);
    for (const rule of rules) {
      const text = rule.body.endsWith("\n") ? rule.body : `${rule.body}\n`;
      outMap.set(`.claude/rules/l1dder/${rule.baseName}.md`, text);
    }
  }

  // 4. Skills folders for Cursor / Claude Code / Codex / OpenCode
  for (const skillDir of resolveSkillDirs(selected)) {
    for (const skill of skills) {
      addSkillFolderToMap(outMap, skillDir, skill);
    }
  }

  // 5. Windsurf (.windsurf/rules/l1dder.md + .windsurf/workflows/<cmd>.md)
  if (selected.has("windsurf")) {
    if (includeRules) {
      outMap.set(".windsurf/rules/l1dder.md", combinedRulesDoc);
    }
    for (const skill of commandSkills) {
      const wfContent = `---\ndescription: ${JSON.stringify(skill.description)}\n---\n\n${skill.body.trim()}\n`;
      outMap.set(`.windsurf/workflows/${skill.name}.md`, wfContent);
    }
  }

  // 6. GitHub Copilot (.github/copilot-instructions.md + .github/prompts/<cmd>.prompt.md)
  if (selected.has("copilot")) {
    if (includeRules) {
      addMergedMarkerFileToMap(projectDir, outMap, ".github/copilot-instructions.md", entrySummary);
    }
    for (const skill of commandSkills) {
      const promptContent = `---\ndescription: ${JSON.stringify(skill.description)}\n---\n\n${skill.body.trim()}\n`;
      outMap.set(`.github/prompts/${skill.name}.prompt.md`, promptContent);
    }
  }

  // 7. Cline & Roo Code (.clinerules/l1dder.md + .roo/rules/l1dder.md)
  if (selected.has("cline") && includeRules) {
    outMap.set(".clinerules/l1dder.md", combinedRulesDoc);
    outMap.set(".roo/rules/l1dder.md", combinedRulesDoc);
  }

  return outMap;
}

/**
 * Remove duplicate skill folders and legacy `.claude/commands` / `.opencode/commands`
 * so no agent ever displays duplicate slash commands.
 */
function pruneDuplicateAndLegacySkillFiles(
  projectDir: string,
  managedSkillNames: readonly string[],
  activeSkillDirs: readonly string[],
): void {
  // 1. Remove legacy .claude/commands and .opencode/commands directories
  for (const legacyCmdDir of [".claude/commands", ".opencode/commands"]) {
    const absCmdDir = join(projectDir, legacyCmdDir);
    if (!existsSync(absCmdDir)) continue;
    for (const name of [...managedSkillNames, ...LEGACY_V02_SKILL_NAMES]) {
      const file = join(absCmdDir, `${name}.md`);
      if (existsSync(file)) {
        rmSync(file, { force: true });
      }
    }
    removeDirIfEmpty(absCmdDir);
    removeDirIfEmpty(dirname(absCmdDir));
  }

  // 2. Remove legacy v0.2 skill folders from all skill directories, and remove managed
  //    skills from skill directories no selected agent reads.
  for (const skillDir of ALL_SKILL_DIRS) {
    const absSkillDir = join(projectDir, skillDir);
    if (!existsSync(absSkillDir)) continue;

    for (const legacyName of LEGACY_V02_SKILL_NAMES) {
      const legacyFolder = join(absSkillDir, legacyName);
      if (existsSync(legacyFolder)) {
        rmSync(legacyFolder, { recursive: true, force: true });
      }
    }

    if (!activeSkillDirs.includes(skillDir)) {
      for (const skillName of managedSkillNames) {
        const dupFolder = join(absSkillDir, skillName);
        if (existsSync(dupFolder)) {
          rmSync(dupFolder, { recursive: true, force: true });
        }
      }
    }

    removeDirIfEmpty(absSkillDir);
    removeDirIfEmpty(dirname(absSkillDir));
  }
}

function removeDirIfEmpty(absDir: string): void {
  try {
    if (!existsSync(absDir) || !statSync(absDir).isDirectory()) return;
    const entries = readdirSync(absDir).filter((e) => e !== ".DS_Store");
    if (entries.length === 0) {
      rmSync(absDir, { recursive: true, force: true });
    }
  } catch {
    // Ignore permission errors on protected parent dirs
  }
}

/**
 * Synchronize agent-specific rule files, slash commands, prompts, and skills
 * for all selected agents (`cursor`, `claude`, `codex`, `windsurf`, `copilot`, `opencode`, `cline`).
 */
export function syncAgentIntegrations(options: {
  readonly projectDir: string;
  readonly rootDir: string;
  readonly language: Language;
  readonly agents: readonly AgentId[];
  readonly scope?: AgentSyncScope | undefined;
}): readonly string[] {
  const { projectDir, rootDir, agents } = options;
  const { skills } = loadProjectRulesAndSkills(projectDir, rootDir);
  const activeSkillDirs = resolveSkillDirs(new Set(agents));

  pruneDuplicateAndLegacySkillFiles(
    projectDir,
    skills.map((s) => s.name),
    activeSkillDirs,
  );

  const rendered = renderAgentFilesMap(options);
  const written: string[] = [];

  for (const [relPath, content] of rendered) {
    const absPath = join(projectDir, relPath);
    mkdirSync(dirname(absPath), { recursive: true });
    writeFileSync(absPath, content, "utf-8");
    written.push(relPath);
  }

  return written.sort();
}

function buildCombinedRulesMarkdown(entrySummary: string, rules: readonly RuleDoc[]): string {
  const sections = [entrySummary];
  for (const rule of rules) {
    sections.push(`\n---\n\n${rule.body.trim()}`);
  }
  return `${sections.join("\n")}\n`;
}
