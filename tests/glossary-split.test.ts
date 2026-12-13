import { createHash } from "node:crypto";
import {
  existsSync,
  mkdtempSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it, vi } from "vitest";

import { runCli } from "../src/cli.js";
import { runProjectDoctor, runProjectSync } from "../src/installer.js";

const repoRoot = fileURLToPath(new URL("..", import.meta.url));
const tempDirs: string[] = [];

function makeTempDir(): string {
  const dir = mkdtempSync(join(tmpdir(), "l1dder-glossary-"));
  tempDirs.push(dir);
  return dir;
}

afterEach(() => {
  for (const dir of tempDirs.splice(0, tempDirs.length)) {
    rmSync(dir, { recursive: true, force: true });
  }
});

function sync(
  dir: string,
  language: "ru" | "en",
  extra: { readonly skillsOnly?: boolean; readonly dryRun?: boolean } = {},
) {
  return runProjectSync({
    projectDir: dir,
    rootDir: "l1dder",
    language,
    agents: ["cursor"],
    force: false,
    updateGitignore: false,
    skillsOnly: extra.skillsOnly ?? false,
    dryRun: extra.dryRun ?? false,
  });
}

function writeLegacy(dir: string, body: string): void {
  mkdirSync(join(dir, "l1dder"), { recursive: true });
  writeFileSync(join(dir, "l1dder/GLOSSARY.md"), body, "utf-8");
}

function snapshotTree(root: string): string[] {
  if (!existsSync(root)) return [];
  const out: string[] = [];
  const walk = (dir: string): void => {
    for (const entry of readdirSync(dir).sort()) {
      if (entry === ".DS_Store") continue;
      const abs = join(dir, entry);
      if (statSync(abs).isDirectory()) walk(abs);
      else {
        const hash = createHash("sha256").update(readFileSync(abs)).digest("hex");
        out.push(`${relative(root, abs)}\0${hash}`);
      }
    }
  };
  walk(root);
  return out;
}

function manifestFiles(dir: string): Record<string, string> {
  const parsed = JSON.parse(readFileSync(join(dir, "l1dder/.l1dder-manifest.json"), "utf-8")) as {
    files: Record<string, string>;
  };
  return parsed.files;
}

const STANDARD_LEGACY = `# Словарь терминов (L1DDER)

## Концепт (\`docs/concept/\`)

Стандартный раздел методологии.

---

## Sprint (\`SPRINT-NN\`)

Исторический заголовок v1.0–v1.3 без /l1-sprint.

---
`;

const CUSTOM_LEGACY = `# Словарь терминов (L1DDER)

## Концепт (\`docs/concept/\`)

Стандартный раздел, его не переносим.

---

## **Заказ**

Покупатель оформляет заказ.

---

## Счёт

Документ на оплату.

---
`;

describe("Seam 2: glossary split", () => {
  it.each(["ru", "en"] as const)("init (%s) ships METHODOLOGY-GLOSSARY.md and not l1dder/GLOSSARY.md", (language) => {
    const dir = makeTempDir();
    const outcome = sync(dir, language);
    expect(existsSync(join(dir, "l1dder/METHODOLOGY-GLOSSARY.md"))).toBe(true);
    expect(existsSync(join(dir, "l1dder/GLOSSARY.md"))).toBe(false);
    expect(existsSync(join(dir, "GLOSSARY.md"))).toBe(false);
    expect(outcome.glossaryMigrated).toBeNull();
    expect(outcome.created).toContain("l1dder/METHODOLOGY-GLOSSARY.md");
    expect(outcome.created).not.toContain("l1dder/GLOSSARY.md");
    expect(manifestFiles(dir)).not.toHaveProperty("GLOSSARY.md");
    expect(manifestFiles(dir)).toHaveProperty("METHODOLOGY-GLOSSARY.md");
    const h1 = readFileSync(join(dir, "l1dder/METHODOLOGY-GLOSSARY.md"), "utf-8").split("\n")[0];
    expect(h1).toBe(language === "ru" ? "# Словарь терминов (L1DDER)" : "# Glossary (L1DDER)");
  });

  it("full sync removes a standard legacy glossary and does not create a root GLOSSARY.md", () => {
    const dir = makeTempDir();
    writeLegacy(dir, STANDARD_LEGACY);
    writeFileSync(
      join(dir, "l1dder/GLOSSARY.md.l1dder-new"),
      "stale\n",
      "utf-8",
    );
    writeFileSync(
      join(dir, "l1dder/.l1dder-manifest.json"),
      `${JSON.stringify({ version: 1, files: { "GLOSSARY.md": "old" } }, null, 2)}\n`,
      "utf-8",
    );

    const outcome = sync(dir, "ru");
    expect(outcome.glossaryMigrated).toEqual({ legacyRemoved: true, movedSections: [] });
    expect(existsSync(join(dir, "l1dder/GLOSSARY.md"))).toBe(false);
    expect(existsSync(join(dir, "l1dder/GLOSSARY.md.l1dder-new"))).toBe(false);
    expect(existsSync(join(dir, "GLOSSARY.md"))).toBe(false);
    expect(existsSync(join(dir, "l1dder/METHODOLOGY-GLOSSARY.md"))).toBe(true);
    expect(manifestFiles(dir)).not.toHaveProperty("GLOSSARY.md");
  });

  it.each(["ru", "en"] as const)(
    "full sync (%s) moves only custom sections into a new root GLOSSARY.md",
    (language) => {
      const dir = makeTempDir();
      writeLegacy(dir, CUSTOM_LEGACY);
      const outcome = sync(dir, language);
      expect(outcome.glossaryMigrated?.legacyRemoved).toBe(true);
      expect(outcome.glossaryMigrated?.movedSections).toEqual(["**Заказ**", "Счёт"]);
      expect(existsSync(join(dir, "l1dder/GLOSSARY.md"))).toBe(false);
      const root = readFileSync(join(dir, "GLOSSARY.md"), "utf-8");
      expect(root.startsWith(language === "ru" ? "# Доменный словарь проекта (GLOSSARY)\n\n" : "# Project Domain Glossary (GLOSSARY)\n\n")).toBe(true);
      expect(root).toContain("## **Заказ**\n\nПокупатель оформляет заказ.");
      expect(root).toContain("## Счёт\n\nДокумент на оплату.");
      expect(root).not.toContain("Концепт");
      expect(root).not.toContain("\n---\n");
    },
  );

  it("copies only the first custom heading when two legacy headings normalize to the same title", () => {
    const dir = makeTempDir();
    writeLegacy(
      dir,
      `# Словарь терминов (L1DDER)

## Заказ

Первая формулировка.

---

## **Заказ**

Вторая формулировка.

---
`,
    );
    const outcome = sync(dir, "ru");
    expect(outcome.glossaryMigrated?.movedSections).toEqual(["Заказ"]);
    const root = readFileSync(join(dir, "GLOSSARY.md"), "utf-8");
    expect(root.match(/^## .+$/gm)).toEqual(["## Заказ"]);
    expect(root).toContain("Первая формулировка.");
    expect(root).not.toContain("Вторая формулировка.");
    expect(existsSync(join(dir, "l1dder/GLOSSARY.md"))).toBe(false);
  });

  it("does not duplicate a custom section already present in the root glossary", () => {
    const dir = makeTempDir();
    writeLegacy(dir, CUSTOM_LEGACY);
    writeFileSync(
      join(dir, "GLOSSARY.md"),
      "# Доменный словарь проекта (GLOSSARY)\n\n## Заказ\n\nУже записан.\n",
      "utf-8",
    );
    const outcome = sync(dir, "ru");
    expect(outcome.glossaryMigrated?.movedSections).toEqual(["Счёт"]);
    const root = readFileSync(join(dir, "GLOSSARY.md"), "utf-8");
    expect(root.match(/^## .+$/gm)).toEqual(["## Заказ", "## Счёт"]);
    expect(root).toContain("Уже записан.");
    expect(root).not.toContain("Покупатель оформляет заказ.");
    expect(existsSync(join(dir, "l1dder/GLOSSARY.md"))).toBe(false);
  });

  it("dry-run reports the move and does not change any file", () => {
    const dir = makeTempDir();
    sync(dir, "ru");
    writeLegacy(dir, CUSTOM_LEGACY);
    const before = snapshotTree(dir);
    const outcome = sync(dir, "ru", { dryRun: true });
    expect(snapshotTree(dir)).toEqual(before);
    expect(outcome.glossaryMigrated).toEqual({
      legacyRemoved: true,
      movedSections: ["**Заказ**", "Счёт"],
    });
    expect(outcome.dryRun).toBe(true);
  });

  it("skills-only sync leaves the legacy glossary untouched", () => {
    const dir = makeTempDir();
    sync(dir, "ru");
    writeLegacy(dir, CUSTOM_LEGACY);
    const manifest = manifestFiles(dir);
    manifest["GLOSSARY.md"] = "keep-me";
    writeFileSync(
      join(dir, "l1dder/.l1dder-manifest.json"),
      `${JSON.stringify({ version: 1, files: manifest }, null, 2)}\n`,
      "utf-8",
    );
    const before = readFileSync(join(dir, "l1dder/GLOSSARY.md"), "utf-8");
    const outcome = sync(dir, "ru", { skillsOnly: true });
    expect(outcome.glossaryMigrated).toBeNull();
    expect(readFileSync(join(dir, "l1dder/GLOSSARY.md"), "utf-8")).toBe(before);
    expect(existsSync(join(dir, "GLOSSARY.md"))).toBe(false);
    expect(manifestFiles(dir)["GLOSSARY.md"]).toBe("keep-me");
  });

  it("prints the migration in the CLI outcome, including dry-run", async () => {
    const dir = makeTempDir();
    sync(dir, "en");
    writeLegacy(dir, CUSTOM_LEGACY);

    const capture = async (args: string[]): Promise<string> => {
      let stdout = "";
      const spy = vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
        stdout += String(chunk);
        return true;
      });
      try {
        const code = await runCli(args);
        expect(code).toBe(0);
        return stdout;
      } finally {
        spy.mockRestore();
      }
    };

    const dry = await capture([
      "node",
      "l1dder",
      "sync",
      "--cwd",
      dir,
      "--yes",
      "--dry-run",
    ]);
    expect(dry).toContain("Legacy l1dder/GLOSSARY.md will be removed.");
    expect(dry).toContain("**Заказ**");
    expect(existsSync(join(dir, "l1dder/GLOSSARY.md"))).toBe(true);

    const applied = await capture(["node", "l1dder", "sync", "--cwd", dir, "--yes"]);
    expect(applied).toContain("Legacy l1dder/GLOSSARY.md was removed.");
    expect(applied).toContain("**Заказ**");
    expect(existsSync(join(dir, "l1dder/GLOSSARY.md"))).toBe(false);
    expect(readFileSync(join(dir, "GLOSSARY.md"), "utf-8")).toContain("# Project Domain Glossary (GLOSSARY)");
  });

  it("doctor requires METHODOLOGY-GLOSSARY.md and warns about a legacy glossary", () => {
    const dir = makeTempDir();
    sync(dir, "ru");
    const clean = runProjectDoctor(dir);
    expect(clean.ok).toBe(true);
    expect(clean.checks.find((check) => check.id === "framework-files")?.status).toBe("pass");
    expect(clean.checks.find((check) => check.id === "legacy-glossary")).toBeUndefined();

    writeLegacy(dir, STANDARD_LEGACY);
    const warned = runProjectDoctor(dir);
    const legacy = warned.checks.find((check) => check.id === "legacy-glossary");
    expect(warned.ok).toBe(true);
    expect(legacy?.status).toBe("warn");
    expect(legacy?.message).toContain("npx l1dder@latest update");
    expect(legacy?.message).toContain("GLOSSARY.md");

    rmSync(join(dir, "l1dder/METHODOLOGY-GLOSSARY.md"));
    const missing = runProjectDoctor(dir);
    const framework = missing.checks.find((check) => check.id === "framework-files");
    expect(missing.ok).toBe(false);
    expect(framework?.status).toBe("fail");
    expect(framework?.message).toContain("METHODOLOGY-GLOSSARY.md");
  });

  it("keeps zero l1dder/GLOSSARY.md references in shipped assets", () => {
    for (const language of ["ru", "en"] as const) {
      const glossary = readFileSync(
        join(repoRoot, "assets/i18n", language, "METHODOLOGY-GLOSSARY.md"),
        "utf-8",
      );
      expect(glossary.startsWith(language === "ru" ? "# Словарь терминов (L1DDER)" : "# Glossary (L1DDER)")).toBe(true);
      expect(glossary).toContain(
        language === "ru"
          ? "## Словарь методологии (`l1dder/METHODOLOGY-GLOSSARY.md`) и доменный словарь проекта (`GLOSSARY.md`)"
          : "## Methodology Glossary (`l1dder/METHODOLOGY-GLOSSARY.md`) vs Project Domain Glossary (`GLOSSARY.md`)",
      );
      expect(existsSync(join(repoRoot, "assets/i18n", language, "GLOSSARY.md"))).toBe(false);
    }

    const hits: string[] = [];
    const walk = (dir: string): void => {
      for (const entry of readdirSync(dir)) {
        const abs = join(dir, entry);
        if (statSync(abs).isDirectory()) {
          walk(abs);
          continue;
        }
        if (!abs.endsWith(".md") && !abs.endsWith(".mdc")) continue;
        const text = readFileSync(abs, "utf-8");
        if (text.includes("l1dder/GLOSSARY.md")) hits.push(relative(repoRoot, abs));
      }
    };
    walk(join(repoRoot, "assets/i18n"));
    expect(hits).toEqual([]);
  });
});
