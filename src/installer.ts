import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

import {
  L1DDER_MARKER_BEGIN,
  L1DDER_MARKER_END,
  renderAgentFilesMap,
  syncAgentIntegrations,
} from "./agents.js";
import { loadLanguageAssets, resolveAssetsDir } from "./assets.js";
import type {
  AgentId,
  DoctorCheck,
  DoctorReport,
  L1dderConfig,
  L1dderManifest,
  Language,
  SkillsManifest,
  SyncOutcome,
} from "./types.js";
import { SUPPORTED_AGENTS, SUPPORTED_LANGUAGES } from "./types.js";

export const CONFIG_FILENAME = "config.json";
export const MANIFEST_FILENAME = ".l1dder-manifest.json";

function sha256Hex(content: string): string {
  return createHash("sha256").update(content, "utf8").digest("hex");
}

function readManifest(projectDir: string, rootDir: string): L1dderManifest | null {
  const manifestPath = join(projectDir, rootDir, MANIFEST_FILENAME);
  if (!existsSync(manifestPath)) return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(manifestPath, "utf-8"));
  } catch {
    throw new Error(`Invalid ${rootDir}/${MANIFEST_FILENAME}: not JSON`);
  }
  if (typeof parsed !== "object" || parsed === null) {
    throw new Error(`Invalid ${rootDir}/${MANIFEST_FILENAME}`);
  }
  const record = parsed as { version?: unknown; files?: unknown };
  if (record.version !== 1 || typeof record.files !== "object" || record.files === null) {
    throw new Error(`Invalid ${rootDir}/${MANIFEST_FILENAME}`);
  }
  const files: Record<string, string> = {};
  for (const key of Object.keys(record.files)) {
    const value = (record.files as Record<string, unknown>)[key];
    if (typeof value !== "string") {
      throw new Error(`Invalid ${rootDir}/${MANIFEST_FILENAME}: files["${key}"] is not a string`);
    }
    files[key] = value;
  }
  return { version: 1, files };
}

function writeManifest(
  projectDir: string,
  rootDir: string,
  files: Readonly<Record<string, string>>,
): void {
  const sorted: Record<string, string> = {};
  for (const key of Object.keys(files).sort()) {
    const hash = files[key];
    if (hash !== undefined) sorted[key] = hash;
  }
  const manifestPath = join(projectDir, rootDir, MANIFEST_FILENAME);
  mkdirSync(dirname(manifestPath), { recursive: true });
  writeFileSync(
    manifestPath,
    `${JSON.stringify({ version: 1, files: sorted }, null, 2)}\n`,
    "utf-8",
  );
}

function readPackageVersion(): string {
  try {
    const pkgPath = join(resolveAssetsDir(), "..", "package.json");
    const parsed = JSON.parse(readFileSync(pkgPath, "utf-8")) as { version?: unknown };
    return typeof parsed.version === "string" ? parsed.version : "1.0.0";
  } catch {
    return "1.0.0";
  }
}

export const PACKAGE_VERSION: string = readPackageVersion();

export const DEFAULT_AGENTS: readonly AgentId[] = ["cursor", "claude", "codex"] as const;

/**
 * Parse a comma-separated list of agent IDs (or `all`).
 */
export function parseAgentsFlag(raw: string | undefined): readonly AgentId[] {
  if (!raw || raw.trim() === "") {
    return [...DEFAULT_AGENTS];
  }
  const parts = raw
    .split(",")
    .map((p) => p.trim().toLowerCase())
    .filter(Boolean);

  if (parts.includes("all")) {
    return [...SUPPORTED_AGENTS];
  }

  const out: AgentId[] = [];
  for (const part of parts) {
    if (!(SUPPORTED_AGENTS as readonly string[]).includes(part)) {
      throw new Error(
        `Unknown agent "${part}". Supported agents: ${SUPPORTED_AGENTS.join(", ")}, all`,
      );
    }
    const typed = part as AgentId;
    if (!out.includes(typed)) {
      out.push(typed);
    }
  }
  return out.length > 0 ? out : [...DEFAULT_AGENTS];
}

/**
 * Parse `--lang` (`ru` or `en`).
 */
export function parseLanguageFlag(raw: string | undefined): Language {
  if (!raw || raw.trim() === "") {
    return "ru";
  }
  const normalized = raw.trim().toLowerCase();
  if (!(SUPPORTED_LANGUAGES as readonly string[]).includes(normalized)) {
    throw new Error(`Unknown --lang "${raw}". Supported languages: ru, en`);
  }
  return normalized as Language;
}

/**
 * Auto-detect agents already present in a repository directory.
 * Defaults to `["cursor", "claude", "codex"]` when none are detected yet,
 * so Cursor, Claude Code, and OpenAI Codex work out of the box.
 */
export function detectExistingAgents(projectDir: string): readonly AgentId[] {
  const detected: AgentId[] = [];
  if (existsSync(join(projectDir, ".cursor"))) detected.push("cursor");
  if (existsSync(join(projectDir, ".claude")) || existsSync(join(projectDir, "CLAUDE.md"))) {
    detected.push("claude");
  }
  if (existsSync(join(projectDir, ".codex")) || existsSync(join(projectDir, ".agents"))) {
    detected.push("codex");
  }
  if (existsSync(join(projectDir, ".windsurf"))) detected.push("windsurf");
  if (existsSync(join(projectDir, ".github/copilot-instructions.md"))) detected.push("copilot");
  if (existsSync(join(projectDir, ".opencode"))) detected.push("opencode");
  if (existsSync(join(projectDir, ".clinerules")) || existsSync(join(projectDir, ".roo"))) {
    detected.push("cline");
  }
  return detected.length > 0 ? detected : [...DEFAULT_AGENTS];
}

/**
 * Read `<rootDir>/config.json` if present.
 */
export function readProjectConfig(projectDir: string, rootDir = "l1dder"): L1dderConfig | null {
  const configPath = join(projectDir, rootDir, CONFIG_FILENAME);
  if (!existsSync(configPath)) return null;
  try {
    const raw = JSON.parse(readFileSync(configPath, "utf-8")) as Partial<L1dderConfig>;
    const language = parseLanguageFlag(raw.language);
    const agents = Array.isArray(raw.agents)
      ? parseAgentsFlag(raw.agents.join(","))
      : [...DEFAULT_AGENTS];
    return {
      version: typeof raw.version === "string" ? raw.version : PACKAGE_VERSION,
      language,
      rootDir: typeof raw.rootDir === "string" && raw.rootDir.length > 0 ? raw.rootDir : rootDir,
      agents,
    };
  } catch {
    return null;
  }
}

/**
 * Write `<rootDir>/config.json`.
 */
export function writeProjectConfig(projectDir: string, config: L1dderConfig): void {
  const configPath = join(projectDir, config.rootDir, CONFIG_FILENAME);
  mkdirSync(dirname(configPath), { recursive: true });
  writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`, "utf-8");
}

/**
 * Merge a newly shipped `skills.json` with an existing user `skills.json`:
 * updates `l1dder` and `core` to the latest shipped definitions while preserving
 * the project's custom `stack` array.
 */
function mergeSkillsManifestJson(existingRaw: string, shippedRaw: string): string {
  try {
    const existing = JSON.parse(existingRaw) as Partial<SkillsManifest>;
    const shipped = JSON.parse(shippedRaw) as SkillsManifest;
    const merged: SkillsManifest = {
      description: shipped.description,
      l1dder: shipped.l1dder,
      core: shipped.core,
      stack: Array.isArray(existing.stack) ? existing.stack : [],
    };
    return `${JSON.stringify(merged, null, 2)}\n`;
  } catch {
    return existingRaw;
  }
}

/** Headings shipped before `/l1-sprint` was added to the Sprint article (v1.0–v1.3). */
const HISTORICAL_METHODOLOGY_HEADINGS = [
  "Sprint (`SPRINT-NN`)",
  "Sprint (`SPRINT-NN`) & `Doctor Checklist` (`TASK-NN.99`)",
];

interface GlossarySection {
  readonly heading: string;
  readonly body: string;
}

function normalizeHeading(heading: string): string {
  return heading
    .replace(/[`*_~]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function parseGlossarySections(markdown: string): GlossarySection[] {
  const sections: GlossarySection[] = [];
  let heading: string | null = null;
  let lines: string[] = [];
  const flush = (): void => {
    if (heading === null) return;
    while (lines.length > 0 && lines[lines.length - 1]?.trim() === "") lines.pop();
    while (lines.length > 0 && lines[lines.length - 1]?.trim() === "---") {
      lines.pop();
      while (lines.length > 0 && lines[lines.length - 1]?.trim() === "") lines.pop();
    }
    sections.push({ heading, body: lines.join("\n") });
  };
  for (const line of markdown.split(/\r?\n/)) {
    const title = /^##\s+(.+)$/.exec(line)?.[1];
    if (title !== undefined) {
      flush();
      heading = title.trim();
      lines = [line];
      continue;
    }
    if (heading !== null) lines.push(line);
  }
  flush();
  return sections;
}

function methodologyHeadingSet(): Set<string> {
  const headings = new Set<string>();
  const assetsDir = resolveAssetsDir();
  for (const lang of ["ru", "en"] as const) {
    const path = join(assetsDir, "i18n", lang, "METHODOLOGY-GLOSSARY.md");
    if (!existsSync(path)) continue;
    for (const section of parseGlossarySections(readFileSync(path, "utf-8"))) {
      headings.add(normalizeHeading(section.heading));
    }
  }
  for (const heading of HISTORICAL_METHODOLOGY_HEADINGS) {
    headings.add(normalizeHeading(heading));
  }
  return headings;
}

/**
 * Move custom `##` sections from a legacy `<rootDir>/GLOSSARY.md` into the root
 * domain glossary, then delete the legacy file. Standard methodology headings
 * (RU, EN, and v1.0–v1.3) stay behind and are dropped with the old file.
 */
function migrateLegacyGlossary(options: {
  readonly projectDir: string;
  readonly rootDir: string;
  readonly language: Language;
  readonly dryRun: boolean;
}): SyncOutcome["glossaryMigrated"] {
  const legacyPath = join(options.projectDir, options.rootDir, "GLOSSARY.md");
  if (!existsSync(legacyPath)) return null;

  const standard = methodologyHeadingSet();
  const custom = parseGlossarySections(readFileSync(legacyPath, "utf-8")).filter(
    (section) => !standard.has(normalizeHeading(section.heading)),
  );
  const rootPath = join(options.projectDir, "GLOSSARY.md");
  const alreadyThere = existsSync(rootPath)
    ? new Set(
        parseGlossarySections(readFileSync(rootPath, "utf-8")).map((section) =>
          normalizeHeading(section.heading),
        ),
      )
    : new Set<string>();
  const toMove = custom.filter((section) => {
    const key = normalizeHeading(section.heading);
    if (alreadyThere.has(key)) return false;
    alreadyThere.add(key);
    return true;
  });

  if (!options.dryRun) {
    if (toMove.length > 0) {
      const block = toMove.map((section) => section.body).join("\n\n");
      if (!existsSync(rootPath)) {
        const title =
          options.language === "ru"
            ? "# Доменный словарь проекта (GLOSSARY)\n\n"
            : "# Project Domain Glossary (GLOSSARY)\n\n";
        writeFileSync(rootPath, `${title}${block}\n`, "utf-8");
      } else {
        const current = readFileSync(rootPath, "utf-8").replace(/\s*$/, "");
        writeFileSync(rootPath, `${current}\n\n${block}\n`, "utf-8");
      }
    }
    rmSync(legacyPath, { force: true });
    rmSync(`${legacyPath}.l1dder-new`, { force: true });
  }

  return { legacyRemoved: true, movedSections: toMove.map((section) => section.heading) };
}

/**
 * Initialize, synchronize, or update `<rootDir>/` and all selected AI agent integrations.
 *
 * - When `skillsOnly` is `false` (default): updates the entire framework (Core rules, skills,
 *   templates, methodology docs, and agent integrations) while preserving project Stack files
 *   (`30-tech-stack.mdc`, `40-skills-router.mdc`, `ci/*`, and the `"stack"` array in `skills.json`).
 * - When `skillsOnly` is `true`: updates ONLY `<rootDir>/skills/**`, merges `<rootDir>/skills.json`,
 *   and refreshes skill/command files in the configured AI agents without touching rules or templates.
 */
export function runProjectSync(options: {
  readonly projectDir: string;
  readonly rootDir: string;
  readonly language: Language;
  readonly agents: readonly AgentId[];
  readonly force: boolean;
  readonly updateGitignore: boolean;
  readonly skillsOnly?: boolean | undefined;
  readonly dryRun?: boolean | undefined;
  readonly targetVersion?: string | undefined;
}): SyncOutcome {
  const {
    projectDir,
    rootDir,
    language,
    agents,
    force,
    updateGitignore,
    skillsOnly = false,
    dryRun = false,
    targetVersion = PACKAGE_VERSION,
  } = options;

  const existingConfig = readProjectConfig(projectDir, rootDir);
  const existingManifest = readManifest(projectDir, rootDir);
  const previousVersion = existingConfig?.version ?? null;
  const effectiveVersion = skillsOnly && existingConfig ? existingConfig.version : targetVersion;
  if (!dryRun) {
    const config: L1dderConfig = {
      version: effectiveVersion,
      language,
      rootDir,
      agents,
    };
    writeProjectConfig(projectDir, config);
  }

  // A skills-only run must not invent a manifest: the next full sync would treat every core edit as a conflict.
  const manifestInitialized = existingManifest === null && !skillsOnly;
  // A skills-only run must not drop core hashes recorded by the last full sync.
  const nextManifestFiles: Record<string, string> = skillsOnly
    ? { ...(existingManifest?.files ?? {}) }
    : {};

  const shipped = loadLanguageAssets(language, rootDir);
  const created: string[] = [];
  const updated: string[] = [];
  const conflicts: string[] = [];
  const preservedStack: string[] = [];

  for (const asset of shipped) {
    const isSkillAsset =
      asset.relativePath.startsWith("skills/") || asset.relativePath === "skills.json";
    if (skillsOnly && !isSkillAsset) {
      continue;
    }

    const relToProject = `${rootDir}/${asset.relativePath}`;
    const absPath = join(projectDir, rootDir, asset.relativePath);
    const exists = existsSync(absPath);
    const isCore = !asset.isStackFile;

    // Special smart-merge for skills.json: keep user's `stack` array while updating `l1dder` & `core`
    if (exists && asset.relativePath === "skills.json" && !force) {
      const currentRaw = readFileSync(absPath, "utf-8");
      const mergedRaw = mergeSkillsManifestJson(currentRaw, asset.content);
      if (mergedRaw !== currentRaw) {
        if (!dryRun) writeFileSync(absPath, mergedRaw, "utf-8");
        updated.push(relToProject);
      }
      preservedStack.push(relToProject);
      continue;
    }

    if (exists && asset.isStackFile && !force) {
      preservedStack.push(relToProject);
      continue;
    }

    const newPath = `${absPath}.l1dder-new`;
    const relNewPath = `${relToProject}.l1dder-new`;

    if (!exists) {
      if (!dryRun) {
        mkdirSync(dirname(absPath), { recursive: true });
        writeFileSync(absPath, asset.content, "utf-8");
        if (isCore && existsSync(newPath)) rmSync(newPath, { force: true });
      }
      created.push(relToProject);
      if (isCore) nextManifestFiles[asset.relativePath] = sha256Hex(asset.content);
      continue;
    }

    const current = readFileSync(absPath, "utf-8");
    if (current === asset.content) {
      if (isCore) nextManifestFiles[asset.relativePath] = sha256Hex(asset.content);
      if (isCore && !dryRun && existsSync(newPath)) rmSync(newPath, { force: true });
      continue;
    }

    if (!isCore) {
      if (!dryRun) {
        mkdirSync(dirname(absPath), { recursive: true });
        writeFileSync(absPath, asset.content, "utf-8");
      }
      updated.push(relToProject);
      continue;
    }

    const recorded = existingManifest?.files[asset.relativePath];
    // A file that already differs, and was not the last copy we shipped, is the user's.
    // Missing from the manifest counts too: we never shipped that bytes.
    const conflict =
      existingManifest !== null &&
      !force &&
      (recorded === undefined || recorded !== sha256Hex(current));

    if (conflict) {
      if (!dryRun) {
        mkdirSync(dirname(newPath), { recursive: true });
        writeFileSync(newPath, asset.content, "utf-8");
      }
      conflicts.push(relNewPath);
      // Keep the recorded hash so the next sync without --force still protects this file.
      if (recorded !== undefined) nextManifestFiles[asset.relativePath] = recorded;
      continue;
    }

    if (!dryRun) {
      mkdirSync(dirname(absPath), { recursive: true });
      writeFileSync(absPath, asset.content, "utf-8");
      if (existsSync(newPath)) rmSync(newPath, { force: true });
    }
    updated.push(relToProject);
    nextManifestFiles[asset.relativePath] = sha256Hex(asset.content);
  }

  let glossaryMigrated: SyncOutcome["glossaryMigrated"] = null;
  if (!skillsOnly) {
    delete nextManifestFiles["GLOSSARY.md"];
    glossaryMigrated = migrateLegacyGlossary({ projectDir, rootDir, language, dryRun });
  }

  if (!dryRun && !(skillsOnly && existingManifest === null)) {
    writeManifest(projectDir, rootDir, nextManifestFiles);
  }

  const scope = skillsOnly ? "skills-only" : "all";
  if (!dryRun && updateGitignore && !skillsOnly) {
    ensureGitignoreBlock(projectDir);
  }

  const agentFilesWritten = dryRun
    ? Array.from(
        renderAgentFilesMap({ projectDir, rootDir, language, agents, scope }).keys(),
      ).sort()
    : syncAgentIntegrations({ projectDir, rootDir, language, agents, scope });

  return {
    rootDir,
    language,
    agents,
    previousVersion,
    targetVersion,
    dryRun,
    manifestInitialized,
    created,
    updated,
    conflicts,
    preservedStack,
    glossaryMigrated,
    agentFilesWritten,
  };
}

/**
 * Lightweight, non-blocking structure check (`npx l1dder doctor`).
 */
export function runProjectDoctor(projectDir: string, rootDir = "l1dder"): DoctorReport {
  const config = readProjectConfig(projectDir, rootDir);
  const language: Language = config?.language ?? "ru";
  const agents: readonly AgentId[] = config?.agents ?? [...DEFAULT_AGENTS];
  const checks: DoctorCheck[] = [];

  const rootAbs = join(projectDir, rootDir);
  if (!existsSync(rootAbs)) {
    checks.push({
      id: "root-dir",
      status: "fail",
      message:
        language === "ru"
          ? `Папка ${rootDir}/ не найдена. Запусти: npx l1dder init`
          : `Directory ${rootDir}/ not found. Run: npx l1dder init`,
    });
    return { ok: false, rootDir, language, agents, checks };
  }

  checks.push({
    id: "root-dir",
    status: "pass",
    message: `${rootDir}/ (v${config?.version ?? PACKAGE_VERSION}, ${language}, agents: ${agents.join(", ")})`,
  });

  const requiredFrameworkFiles = [
    "METHODOLOGY.md",
    "METHODOLOGY-GLOSSARY.md",
    "skills.json",
    "rules/00-methodology.mdc",
    "rules/10-conventions.mdc",
    "rules/20-workflow.mdc",
    "rules/30-tech-stack.mdc",
    "rules/40-skills-router.mdc",
    "skills/l1-onboard/SKILL.md",
    "skills/l1-idea/SKILL.md",
    "skills/l1-feature/SKILL.md",
    "skills/l1-planning/SKILL.md",
    "skills/l1-sprint/SKILL.md",
    "skills/l1-task/SKILL.md",
    "skills/l1-hotfix/SKILL.md",
    "skills/l1-chore/SKILL.md",
    "skills/l1-fast/SKILL.md",
    "skills/l1-evo/SKILL.md",
    "templates/tasks/doctor-e2e-scenarios-template.md",
    "skills/ponytail/SKILL.md",
    "skills/grilling/SKILL.md",
    "skills/codebase-design/SKILL.md",
  ];

  const missingFramework = requiredFrameworkFiles.filter(
    (rel) => !existsSync(join(rootAbs, rel)),
  );
  if (missingFramework.length === 0) {
    checks.push({
      id: "framework-files",
      status: "pass",
      message:
        language === "ru"
          ? `Все ключевые правила и встроенные скиллы в ${rootDir}/ на месте`
          : `All core rules and bundled skills in ${rootDir}/ are present`,
    });
  } else {
    checks.push({
      id: "framework-files",
      status: "fail",
      message:
        language === "ru"
          ? `Отсутствуют файлы в ${rootDir}/: ${missingFramework.join(", ")} (запусти npx l1dder update)`
          : `Missing files in ${rootDir}/: ${missingFramework.join(", ")} (run npx l1dder update)`,
    });
  }

  if (existsSync(join(rootAbs, "GLOSSARY.md"))) {
    checks.push({
      id: "legacy-glossary",
      status: "warn",
      message:
        language === "ru"
          ? `Найден устаревший ${rootDir}/GLOSSARY.md. Запусти npx l1dder@latest update, чтобы перенести пользовательские термины в корневой GLOSSARY.md и удалить старый файл.`
          : `Legacy ${rootDir}/GLOSSARY.md is still present. Run npx l1dder@latest update to move custom terms into the root GLOSSARY.md and remove the legacy file.`,
    });
  }

  const docsDir = join(projectDir, "docs");
  if (!existsSync(docsDir)) {
    checks.push({
      id: "docs-onboard",
      status: "warn",
      message:
        language === "ru"
          ? "Папка docs/ ещё не создана — открой чат агента и вызови /l1-onboard"
          : "docs/ folder not created yet — open your agent chat and run /l1-onboard",
    });
  } else {
    const coreDocs = ["docs/ideas.md", "docs/backlog.md", "docs/roadmap.md"];
    const missingDocs = coreDocs.filter((rel) => !existsSync(join(projectDir, rel)));
    if (missingDocs.length === 0) {
      checks.push({
        id: "docs-screens",
        status: "pass",
        message:
          language === "ru"
            ? "Три экрана управления (docs/ideas.md, docs/backlog.md, docs/roadmap.md) созданы"
            : "All 3 control screens (docs/ideas.md, docs/backlog.md, docs/roadmap.md) exist",
      });
    } else {
      checks.push({
        id: "docs-screens",
        status: "warn",
        message:
          language === "ru"
            ? `Ещё не созданы: ${missingDocs.join(", ")} (вызови /l1-onboard)`
            : `Not created yet: ${missingDocs.join(", ")} (run /l1-onboard)`,
      });
    }
  }

  return {
    ok: checks.every((c) => c.status !== "fail"),
    rootDir,
    language,
    agents,
    checks,
  };
}

function ensureGitignoreBlock(projectDir: string): void {
  const gitignorePath = join(projectDir, ".gitignore");
  const existing = existsSync(gitignorePath) ? readFileSync(gitignorePath, "utf-8") : "";
  if (existing.includes(L1DDER_MARKER_BEGIN)) return;

  const block = [
    L1DDER_MARKER_BEGIN,
    ".env",
    ".env.local",
    ".env.*.local",
    ".DS_Store",
    L1DDER_MARKER_END,
    "",
  ].join("\n");

  const next =
    existing.length === 0
      ? block
      : existing.endsWith("\n")
        ? `${existing}\n${block}`
        : `${existing}\n\n${block}`;
  writeFileSync(gitignorePath, next, "utf-8");
}
