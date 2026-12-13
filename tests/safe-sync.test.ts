import { createHash } from "node:crypto";
import {
  existsSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

import { parseArgv, runCli } from "../src/cli.js";
import { PACKAGE_VERSION, runProjectSync } from "../src/installer.js";
import { STACK_PROTECTED_FILES } from "../src/assets.js";

const tempDirs: string[] = [];

function makeTempDir(): string {
  const dir = mkdtempSync(join(tmpdir(), "l1dder-safe-sync-"));
  tempDirs.push(dir);
  return dir;
}

afterEach(() => {
  for (const dir of tempDirs.splice(0, tempDirs.length)) {
    rmSync(dir, { recursive: true, force: true });
  }
});

function sha256(content: string): string {
  return createHash("sha256").update(content, "utf8").digest("hex");
}

function sha256File(path: string): string {
  return createHash("sha256").update(readFileSync(path)).digest("hex");
}

function snapshotTree(root: string): string[] {
  const out: string[] = [];
  const walk = (dir: string): void => {
    for (const entry of readdirSync(dir).sort()) {
      if (entry === ".DS_Store") continue;
      const abs = join(dir, entry);
      if (statSync(abs).isDirectory()) walk(abs);
      else out.push(`${relative(root, abs)}\0${sha256File(abs)}`);
    }
  };
  walk(root);
  return out;
}

function readManifest(dir: string): { version: number; files: Record<string, string> } {
  return JSON.parse(readFileSync(join(dir, "l1dder/.l1dder-manifest.json"), "utf-8")) as {
    version: number;
    files: Record<string, string>;
  };
}

function writeManifest(
  dir: string,
  files: Record<string, string>,
): void {
  const sorted: Record<string, string> = {};
  for (const key of Object.keys(files).sort()) {
    const hash = files[key];
    if (hash !== undefined) sorted[key] = hash;
  }
  writeFileSync(
    join(dir, "l1dder/.l1dder-manifest.json"),
    `${JSON.stringify({ version: 1, files: sorted }, null, 2)}\n`,
    "utf-8",
  );
}

function readConfigVersion(dir: string): string {
  const config = JSON.parse(readFileSync(join(dir, "l1dder/config.json"), "utf-8")) as {
    version: string;
  };
  return config.version;
}

function writeConfigVersion(dir: string, version: string): void {
  const config = JSON.parse(readFileSync(join(dir, "l1dder/config.json"), "utf-8")) as {
    version: string;
  };
  config.version = version;
  writeFileSync(join(dir, "l1dder/config.json"), `${JSON.stringify(config, null, 2)}\n`, "utf-8");
}

function initProject(dir: string, language: "ru" | "en" = "ru"): void {
  runProjectSync({
    projectDir: dir,
    rootDir: "l1dder",
    language,
    agents: ["cursor", "claude"],
    force: false,
    updateGitignore: false,
  });
}

async function captureStdout(run: () => Promise<number>): Promise<{ code: number; stdout: string }> {
  let stdout = "";
  const spy = vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
    stdout += String(chunk);
    return true;
  });
  try {
    const code = await run();
    return { code, stdout };
  } finally {
    spy.mockRestore();
  }
}

describe("Seam 1: safe sync", () => {
  it("writes a sorted manifest of core sha256 hashes and refreshes an unmodified core file", () => {
    const dir = makeTempDir();
    const outcome = runProjectSync({
      projectDir: dir,
      rootDir: "l1dder",
      language: "ru",
      agents: ["codex"],
      force: false,
      updateGitignore: false,
    });

    expect(outcome.manifestInitialized).toBe(true);
    expect(outcome.glossaryMigrated).toBeNull();
    expect(outcome.conflicts).toEqual([]);
    expect(outcome.previousVersion).toBeNull();
    expect(outcome.targetVersion).toBe(PACKAGE_VERSION);
    expect(outcome.dryRun).toBe(false);

    const manifest = readManifest(dir);
    const keys = Object.keys(manifest.files);
    expect(manifest.version).toBe(1);
    expect(keys).toEqual([...keys].sort());
    expect(keys.some((key) => key.includes("\\"))).toBe(false);
    for (const stackFile of STACK_PROTECTED_FILES) {
      expect(manifest.files[stackFile]).toBeUndefined();
    }
    expect(manifest.files["config.json"]).toBeUndefined();

    const coreRel = "rules/10-conventions.mdc";
    const corePath = join(dir, "l1dder", coreRel);
    expect(manifest.files[coreRel]).toBe(sha256(readFileSync(corePath, "utf-8")));

    const ruContent = readFileSync(corePath, "utf-8");
    const switched = runProjectSync({
      projectDir: dir,
      rootDir: "l1dder",
      language: "en",
      agents: ["codex"],
      force: false,
      updateGitignore: false,
    });
    const enContent = readFileSync(corePath, "utf-8");
    expect(enContent).not.toBe(ruContent);
    expect(existsSync(`${corePath}.l1dder-new`)).toBe(false);
    expect(switched.conflicts).toEqual([]);
    expect(switched.updated).toContain(`l1dder/${coreRel}`);
    expect(switched.manifestInitialized).toBe(false);
    expect(readManifest(dir).files[coreRel]).toBe(sha256(enContent));
  });

  it("keeps a locally edited core file, writes .l1dder-new, and names the conflict", async () => {
    const dir = makeTempDir();
    initProject(dir);
    const coreRel = "rules/10-conventions.mdc";
    const corePath = join(dir, "l1dder", coreRel);
    const shipped = readFileSync(corePath, "utf-8");
    const local = `${shipped}\nLOCAL EDIT\n`;
    writeFileSync(corePath, local, "utf-8");

    const outcome = runProjectSync({
      projectDir: dir,
      rootDir: "l1dder",
      language: "ru",
      agents: ["claude"],
      force: false,
      updateGitignore: false,
    });

    const conflictPath = `l1dder/${coreRel}.l1dder-new`;
    expect(readFileSync(corePath, "utf-8")).toBe(local);
    expect(readFileSync(join(dir, conflictPath), "utf-8")).toBe(shipped);
    expect(outcome.conflicts).toContain(conflictPath);
    expect(outcome.updated).not.toContain(`l1dder/${coreRel}`);
    expect(readManifest(dir).files[coreRel]).toBe(sha256(shipped));

    const again = runProjectSync({
      projectDir: dir,
      rootDir: "l1dder",
      language: "ru",
      agents: ["claude"],
      force: false,
      updateGitignore: false,
    });
    expect(readFileSync(corePath, "utf-8")).toBe(local);
    expect(again.conflicts).toContain(conflictPath);

    const { code, stdout } = await captureStdout(() =>
      runCli(["node", "l1dder", "sync", "--cwd", dir, "--yes"]),
    );
    expect(code).toBe(0);
    expect(stdout).toContain(conflictPath);
    expect(stdout).toContain("--force");
    expect(readFileSync(corePath, "utf-8")).toBe(local);
  });

  it("dry-run reports the plan and does not create, change, or delete any file", async () => {
    const dir = makeTempDir();
    initProject(dir);

    const methodology = join(dir, "l1dder/METHODOLOGY.md");
    rmSync(methodology);

    const unchangedRel = "rules/00-methodology.mdc";
    const unchangedPath = join(dir, "l1dder", unchangedRel);
    const oldShipped = "OLD-SHIPPED core rule\n";
    writeFileSync(unchangedPath, oldShipped, "utf-8");
    const manifest = readManifest(dir);
    manifest.files[unchangedRel] = sha256(oldShipped);
    writeManifest(dir, manifest.files);

    const conflictRel = "rules/10-conventions.mdc";
    writeFileSync(join(dir, "l1dder", conflictRel), "LOCAL EDIT\n", "utf-8");

    const skills = JSON.parse(readFileSync(join(dir, "l1dder/skills.json"), "utf-8")) as {
      stack: unknown[];
    };
    skills.stack = [{ repo: "example/skills", skills: ["missing-skill"] }];
    writeFileSync(join(dir, "l1dder/skills.json"), `${JSON.stringify(skills, null, 2)}\n`, "utf-8");

    const before = snapshotTree(dir);
    const outcome = runProjectSync({
      projectDir: dir,
      rootDir: "l1dder",
      language: "ru",
      agents: ["cursor"],
      force: false,
      updateGitignore: true,
      dryRun: true,
    });

    expect(outcome.dryRun).toBe(true);
    expect(outcome.created).toContain("l1dder/METHODOLOGY.md");
    expect(outcome.updated).toContain(`l1dder/${unchangedRel}`);
    expect(outcome.conflicts).toContain(`l1dder/${conflictRel}.l1dder-new`);
    expect(outcome.agentFilesWritten.length).toBeGreaterThan(0);
    expect(outcome.agentFilesWritten).toEqual([...outcome.agentFilesWritten].sort());
    expect(outcome.glossaryMigrated).toBeNull();
    expect(existsSync(methodology)).toBe(false);
    expect(existsSync(join(dir, `l1dder/${conflictRel}.l1dder-new`))).toBe(false);
    expect(snapshotTree(dir)).toEqual(before);

    expect(parseArgv(["node", "l1dder", "sync", "--dry-run"]).dryRun).toBe(true);
    expect(parseArgv(["node", "l1dder", "sync", "-n"]).dryRun).toBe(true);

    const fetchSpy = vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("no network"));
    try {
      const { code, stdout } = await captureStdout(() =>
        runCli(["node", "l1dder", "sync", "-n", "--cwd", dir]),
      );
      expect(code).toBe(0);
      expect(fetchSpy).not.toHaveBeenCalled();
      expect(stdout).toContain("[пробный прогон — файлы не изменены]");
      expect(stdout).toContain(`l1dder/${unchangedRel}`);
      expect(stdout).toContain(`l1dder/${conflictRel}.l1dder-new`);
      expect(snapshotTree(dir)).toEqual(before);
    } finally {
      fetchSpy.mockRestore();
    }
  });

  it("sync --force overwrites the conflict, updates the manifest, and deletes .l1dder-new", () => {
    const dir = makeTempDir();
    initProject(dir);
    const coreRel = "rules/10-conventions.mdc";
    const corePath = join(dir, "l1dder", coreRel);
    const shipped = readFileSync(corePath, "utf-8");
    writeFileSync(corePath, "LOCAL EDIT\n", "utf-8");

    runProjectSync({
      projectDir: dir,
      rootDir: "l1dder",
      language: "ru",
      agents: ["codex"],
      force: false,
      updateGitignore: false,
    });
    expect(existsSync(`${corePath}.l1dder-new`)).toBe(true);

    const forced = runProjectSync({
      projectDir: dir,
      rootDir: "l1dder",
      language: "ru",
      agents: ["codex"],
      force: true,
      updateGitignore: false,
    });

    expect(readFileSync(corePath, "utf-8")).toBe(shipped);
    expect(existsSync(`${corePath}.l1dder-new`)).toBe(false);
    expect(forced.conflicts).toEqual([]);
    expect(forced.updated).toContain(`l1dder/${coreRel}`);
    expect(readManifest(dir).files[coreRel]).toBe(sha256(shipped));
  });

  it("first sync without a manifest updates core files, keeps stack files, and activates protection", async () => {
    const dir = makeTempDir();
    initProject(dir);
    rmSync(join(dir, "l1dder/.l1dder-manifest.json"));

    const coreRel = "rules/10-conventions.mdc";
    const corePath = join(dir, "l1dder", coreRel);
    const shipped = readFileSync(corePath, "utf-8");
    writeFileSync(corePath, "LEGACY LOCAL\n", "utf-8");

    const stackPath = join(dir, "l1dder/rules/30-tech-stack.mdc");
    const customStack = "# Custom stack stays\n";
    writeFileSync(stackPath, customStack, "utf-8");

    const outcome = runProjectSync({
      projectDir: dir,
      rootDir: "l1dder",
      language: "ru",
      agents: ["codex"],
      force: false,
      updateGitignore: false,
    });

    expect(outcome.manifestInitialized).toBe(true);
    expect(outcome.conflicts).toEqual([]);
    expect(readFileSync(corePath, "utf-8")).toBe(shipped);
    expect(existsSync(`${corePath}.l1dder-new`)).toBe(false);
    expect(readFileSync(stackPath, "utf-8")).toBe(customStack);
    expect(outcome.preservedStack).toContain("l1dder/rules/30-tech-stack.mdc");
    expect(readManifest(dir).files[coreRel]).toBe(sha256(shipped));
    expect(readManifest(dir).files["rules/30-tech-stack.mdc"]).toBeUndefined();

    rmSync(join(dir, "l1dder/.l1dder-manifest.json"));
    writeFileSync(corePath, "LEGACY LOCAL\n", "utf-8");
    const { code, stdout } = await captureStdout(() =>
      runCli(["node", "l1dder", "update", "--cwd", dir, "--yes"]),
    );
    expect(code).toBe(0);
    expect(stdout).toContain("Защита локальных правок включена");
    expect(existsSync(`${corePath}.l1dder-new`)).toBe(false);
    expect(readFileSync(stackPath, "utf-8")).toBe(customStack);
  });

  it("refuses a downgrade unless --force is passed", async () => {
    const dir = makeTempDir();
    await runCli(["node", "l1dder", "init", "--cwd", dir, "--lang", "ru", "--agents", "codex", "--yes"]);
    expect(readConfigVersion(dir)).toBe(PACKAGE_VERSION);
    const before = snapshotTree(dir);

    let stderr = "";
    const errSpy = vi.spyOn(process.stderr, "write").mockImplementation((chunk) => {
      stderr += String(chunk);
      return true;
    });
    try {
      const code = await runCli(["node", "l1dder", "sync", "--cwd", dir], { targetVersion: "1.1.0" });
      expect(code).toBe(1);
    } finally {
      errSpy.mockRestore();
    }
    expect(stderr).toContain(`v${PACKAGE_VERSION}`);
    expect(stderr).toContain("v1.1.0");
    expect(stderr).toContain("npx l1dder@latest");
    expect(stderr).toContain("--force");
    expect(snapshotTree(dir)).toEqual(before);

    const { code, stdout } = await captureStdout(() =>
      runCli(["node", "l1dder", "sync", "--cwd", dir, "--force"], { targetVersion: "1.1.0" }),
    );
    expect(code).toBe(0);
    expect(stdout).toContain(`понижен с v${PACKAGE_VERSION} до v1.1.0 (--force)`);
    expect(readConfigVersion(dir)).toBe("1.1.0");
  });

  it("update --skills keeps config.json version and non-skill manifest keys", async () => {
    const dir = makeTempDir();
    initProject(dir);
    writeConfigVersion(dir, "1.2.0");

    const manifest = readManifest(dir);
    const coreRel = "rules/00-methodology.mdc";
    const coreHash = manifest.files[coreRel];
    manifest.files["custom/note.md"] = "deadbeef";
    const skillRel = "skills/l1-task/SKILL.md";
    const skillPath = join(dir, "l1dder", skillRel);
    const shippedSkill = readFileSync(skillPath, "utf-8");
    const oldSkill = "# Old l1-task skill\n";
    writeFileSync(skillPath, oldSkill, "utf-8");
    manifest.files[skillRel] = sha256(oldSkill);
    writeManifest(dir, manifest.files);

    const corePath = join(dir, "l1dder", coreRel);
    const coreBefore = readFileSync(corePath, "utf-8");

    const { code, stdout } = await captureStdout(() =>
      runCli(["node", "l1dder", "update", "--skills", "--cwd", dir, "--yes"], {
        targetVersion: "9.9.9",
        releasesCatalog: [],
      }),
    );

    expect(code).toBe(0);
    expect(readConfigVersion(dir)).toBe("1.2.0");
    expect(readFileSync(corePath, "utf-8")).toBe(coreBefore);
    expect(readFileSync(skillPath, "utf-8")).toBe(shippedSkill);
    const next = readManifest(dir);
    expect(next.files[coreRel]).toBe(coreHash);
    expect(next.files["custom/note.md"]).toBe("deadbeef");
    expect(next.files[skillRel]).toBe(sha256(shippedSkill));
    expect(stdout).toContain("1.2.0");
    expect(stdout).toContain("config.json");
  });

  it("prints an honest version direction in Russian and English", async () => {
    async function direction(
      language: "ru" | "en",
      from: string,
      to: string,
      extra: string[] = [],
    ): Promise<string> {
      const dir = makeTempDir();
      await runCli([
        "node",
        "l1dder",
        "init",
        "--cwd",
        dir,
        "--lang",
        language,
        "--agents",
        "codex",
        "--yes",
      ]);
      writeConfigVersion(dir, from);
      const { stdout } = await captureStdout(() =>
        runCli(["node", "l1dder", "update", "--cwd", dir, ...extra], {
          targetVersion: to,
          releasesCatalog: [],
        }),
      );
      return stdout;
    }

    const upgradedRu = await direction("ru", "1.0.0", "1.2.0", ["--yes"]);
    expect(upgradedRu).toContain("обновлён с v1.0.0 до v1.2.0");

    const sameRu = await direction("ru", "1.2.0", "1.2.0", ["--yes"]);
    expect(sameRu).toContain("уже на v1.2.0 (синхронизировано)");

    const downRu = await direction("ru", "1.3.0", "1.1.0", ["--force"]);
    expect(downRu).toContain("понижен с v1.3.0 до v1.1.0 (--force)");

    const upgradedEn = await direction("en", "1.0.0", "1.2.0", ["--yes"]);
    expect(upgradedEn).toContain("updated from v1.0.0 to v1.2.0");

    const sameEn = await direction("en", "1.2.0", "1.2.0", ["--yes"]);
    expect(sameEn).toContain("already on v1.2.0 (synced)");

    const downEn = await direction("en", "1.3.0", "1.1.0", ["--force"]);
    expect(downEn).toContain("downgraded from v1.3.0 to v1.1.0 (--force)");

    const fresh = makeTempDir();
    initProject(fresh, "en");
    rmSync(join(fresh, "l1dder/config.json"));
    rmSync(join(fresh, "l1dder/.l1dder-manifest.json"));
    const { stdout } = await captureStdout(() =>
      runCli(["node", "l1dder", "sync", "--cwd", fresh, "--lang", "en", "--yes"]),
    );
    expect(stdout).toContain(`updated to v${PACKAGE_VERSION}`);
    expect(stdout).not.toContain("updated from v");
    expect(stdout).toContain("Local-edit protection is now active");
  });

  it("refuses update --skills downgrade unless --force is passed", async () => {
    const dir = makeTempDir();
    initProject(dir);
    writeConfigVersion(dir, "9.9.9");
    const before = snapshotTree(dir);

    let stderr = "";
    const errSpy = vi.spyOn(process.stderr, "write").mockImplementation((chunk) => {
      stderr += String(chunk);
      return true;
    });
    let code = 0;
    try {
      code = await runCli(["node", "l1dder", "update", "--skills", "--cwd", dir, "--yes"], {
        targetVersion: "1.3.0",
      });
    } finally {
      errSpy.mockRestore();
    }

    expect(code).toBe(1);
    expect(stderr).toContain("v9.9.9");
    expect(stderr).toContain("v1.3.0");
    expect(snapshotTree(dir)).toEqual(before);
  });

  it("does not seed a partial manifest when update --skills runs on a legacy project", async () => {
    const dir = makeTempDir();
    initProject(dir);
    rmSync(join(dir, "l1dder/.l1dder-manifest.json"));
    const coreRel = "rules/10-conventions.mdc";
    const corePath = join(dir, "l1dder", coreRel);
    const shipped = readFileSync(corePath, "utf-8");
    writeFileSync(corePath, `${shipped}\nLEGACY EDIT\n`, "utf-8");

    const skillsOnly = runProjectSync({
      projectDir: dir,
      rootDir: "l1dder",
      language: "ru",
      agents: ["codex"],
      force: false,
      updateGitignore: false,
      skillsOnly: true,
    });

    expect(skillsOnly.manifestInitialized).toBe(false);
    expect(existsSync(join(dir, "l1dder/.l1dder-manifest.json"))).toBe(false);

    const full = runProjectSync({
      projectDir: dir,
      rootDir: "l1dder",
      language: "ru",
      agents: ["codex"],
      force: false,
      updateGitignore: false,
    });

    expect(full.conflicts).toEqual([]);
    expect(full.manifestInitialized).toBe(true);
    expect(readFileSync(corePath, "utf-8")).toBe(shipped);
    expect(existsSync(`${corePath}.l1dder-new`)).toBe(false);
    const manifest = readManifest(dir);
    expect(manifest.files[coreRel]).toBe(sha256(shipped));
    expect(Object.keys(manifest.files).some((key) => key.startsWith("rules/"))).toBe(true);
    expect(Object.keys(manifest.files).some((key) => key.startsWith("skills/"))).toBe(true);
  });

  it("throws on a corrupted manifest before config.json is touched", () => {
    const dir = makeTempDir();
    initProject(dir);
    const configPath = join(dir, "l1dder/config.json");
    const before = readFileSync(configPath, "utf-8");
    writeFileSync(join(dir, "l1dder/.l1dder-manifest.json"), "{ not json", "utf-8");

    expect(() =>
      runProjectSync({
        projectDir: dir,
        rootDir: "l1dder",
        language: "en",
        agents: ["codex"],
        force: false,
        updateGitignore: false,
      }),
    ).toThrow(/not JSON/);
    expect(readFileSync(configPath, "utf-8")).toBe(before);
  });

  it("does not print framework agent steps after update --skills", async () => {
    const dir = makeTempDir();
    initProject(dir);
    writeConfigVersion(dir, "1.1.0");

    const { code, stdout } = await captureStdout(() =>
      runCli(["node", "l1dder", "update", "--skills", "--cwd", dir, "--yes"], {
        targetVersion: "1.3.0",
        releasesCatalog: [],
      }),
    );

    expect(code).toBe(0);
    expect(stdout).not.toContain("🤖");
    expect(readConfigVersion(dir)).toBe("1.1.0");
  });
});
