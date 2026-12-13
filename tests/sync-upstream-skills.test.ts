import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

import { loadLanguageAssets } from "../src/assets.js";
import { syncUpstreamSkills, verifyUpstreamLock } from "../scripts/sync-upstream-skills.mjs";

const REPO = "owner/repo";
const PINNED = "c".repeat(40);
const HEAD = "b".repeat(40);
const SKILL = "skill\n";
const SHELL = "shell\n";
const DEEP = "deep\n";
const HASH = {
  skill: "3088e5b60779a95389e4ed08d2ecee6eaac2311c590dab3f2e4beb3090a54f00",
  shell: "5c485cdc1a890a816971ba337bbfb6d58cd8edaee7f53fd38fb41f59150aa597",
  deep: "64896f89fd11190013b70103e603a1c5826e56b7fb7d2197ab279b0690043599",
};
const SORTED_FILES = {
  "alpha/DEEPENING.md": HASH.deep,
  "alpha/SKILL.md": HASH.skill,
  "alpha/scripts/x.sh": HASH.shell,
};

const tempDirs: string[] = [];

afterEach(() => {
  for (const dir of tempDirs.splice(0)) rmSync(dir, { recursive: true, force: true });
});

function tempDir(): string {
  const dir = mkdtempSync(join(tmpdir(), "l1dder-skills-sync-"));
  tempDirs.push(dir);
  return dir;
}

function arrayBufferOf(text: string): ArrayBuffer {
  const buf = Buffer.from(text);
  return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
}

function treeFor(commit: string) {
  return {
    treeUrl: `https://api.github.com/repos/${REPO}/git/trees/${commit}?recursive=1`,
    body: {
      tree: [
        { path: "skills/alpha/SKILL.md", type: "blob" },
        { path: "skills/alpha/scripts/x.sh", type: "blob" },
        { path: "skills/alpha/DEEPENING.md", type: "blob" },
        { path: "skills/alpha/agents/openai.yaml", type: "blob" },
        { path: "skills/alpha/notes", type: "tree" },
        { path: "other/README.md", type: "blob" },
      ],
    },
    raw: {
      [`https://raw.githubusercontent.com/${REPO}/${commit}/skills/alpha/SKILL.md`]: SKILL,
      [`https://raw.githubusercontent.com/${REPO}/${commit}/skills/alpha/scripts/x.sh`]: SHELL,
      [`https://raw.githubusercontent.com/${REPO}/${commit}/skills/alpha/DEEPENING.md`]: DEEP,
      [`https://raw.githubusercontent.com/${REPO}/${commit}/skills/alpha/agents/openai.yaml`]: "secret\n",
    },
  };
}

function createFetcher(options: {
  commits?: Record<string, string>;
  trees: Record<string, { tree: Array<{ path: string; type: string }>; truncated?: boolean }>;
  raw: Record<string, string>;
}) {
  const calls: Array<{ url: string; headers: Record<string, string> }> = [];
  const fetcher = async (url: string, init?: { headers?: Record<string, string> }) => {
    calls.push({ url, headers: init?.headers ?? {} });
    const sha = options.commits?.[url];
    if (sha !== undefined) {
      return { ok: true, status: 200, json: async () => ({ sha }), arrayBuffer: async () => new ArrayBuffer(0) };
    }
    const tree = options.trees[url];
    if (tree) {
      return { ok: true, status: 200, json: async () => tree, arrayBuffer: async () => new ArrayBuffer(0) };
    }
    const text = options.raw[url];
    if (text !== undefined) {
      return { ok: true, status: 200, json: async () => ({}), arrayBuffer: async () => arrayBufferOf(text) };
    }
    return { ok: false, status: 404, json: async () => ({}), arrayBuffer: async () => new ArrayBuffer(0) };
  };
  return { fetcher, calls };
}

function writeLock(dir: string, commit: string): { lockPath: string; skillsCoreDir: string } {
  const lockPath = join(dir, "upstream-skills.json");
  const skillsCoreDir = join(dir, "skills-core");
  writeFileSync(
    lockPath,
    `${JSON.stringify({ version: 1, sources: [{ repo: REPO, commit, skills: ["alpha"] }], files: {} }, null, 2)}\n`,
  );
  return { lockPath, skillsCoreDir };
}

function seedStale(skillsCoreDir: string): void {
  mkdirSync(join(skillsCoreDir, "alpha", "scripts"), { recursive: true });
  writeFileSync(join(skillsCoreDir, "alpha", "old.md"), "old");
  writeFileSync(join(skillsCoreDir, "alpha", "scripts", "gone.sh"), "gone");
  mkdirSync(join(skillsCoreDir, "orphan"), { recursive: true });
  writeFileSync(join(skillsCoreDir, "orphan", "SKILL.md"), "orphan");
}

async function syncedFixture() {
  const dir = tempDir();
  const paths = writeLock(dir, PINNED);
  const pinned = treeFor(PINNED);
  const { fetcher } = createFetcher({ trees: { [pinned.treeUrl]: pinned.body }, raw: pinned.raw });
  await syncUpstreamSkills({ ...paths, fetcher, token: "" });
  return paths;
}

describe("syncUpstreamSkills", () => {
  it("downloads nested skill files, skips agents, drops stale files and writes sorted sha256 locks", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const dir = tempDir();
    const { lockPath, skillsCoreDir } = writeLock(dir, PINNED);
    seedStale(skillsCoreDir);
    const pinned = treeFor(PINNED);
    const { fetcher, calls } = createFetcher({ trees: { [pinned.treeUrl]: pinned.body }, raw: pinned.raw });

    const result = await syncUpstreamSkills({ lockPath, skillsCoreDir, fetcher, token: "" });

    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
    expect(calls.map((call) => call.url)).toEqual([
      pinned.treeUrl,
      `https://raw.githubusercontent.com/${REPO}/${PINNED}/skills/alpha/SKILL.md`,
      `https://raw.githubusercontent.com/${REPO}/${PINNED}/skills/alpha/scripts/x.sh`,
      `https://raw.githubusercontent.com/${REPO}/${PINNED}/skills/alpha/DEEPENING.md`,
    ]);
    expect(calls.every((call) => call.headers.Accept === "application/vnd.github+json")).toBe(true);
    expect(calls.every((call) => call.headers["User-Agent"] === "l1dder-skills-sync")).toBe(true);
    expect(readFileSync(join(skillsCoreDir, "alpha/SKILL.md"), "utf-8")).toBe(SKILL);
    expect(readFileSync(join(skillsCoreDir, "alpha/scripts/x.sh"), "utf-8")).toBe(SHELL);
    expect(readFileSync(join(skillsCoreDir, "alpha/DEEPENING.md"), "utf-8")).toBe(DEEP);
    expect(existsSync(join(skillsCoreDir, "alpha/agents/openai.yaml"))).toBe(false);
    expect(existsSync(join(skillsCoreDir, "alpha/old.md"))).toBe(false);
    expect(existsSync(join(skillsCoreDir, "alpha/scripts/gone.sh"))).toBe(false);
    expect(existsSync(join(skillsCoreDir, "orphan"))).toBe(false);
    expect(result.fileCount).toBe(3);
    expect(result.files).toEqual(SORTED_FILES);
    expect(Object.keys(result.files)).toEqual(["alpha/DEEPENING.md", "alpha/SKILL.md", "alpha/scripts/x.sh"]);
    const lock = JSON.parse(readFileSync(lockPath, "utf-8")) as { version: number; files: Record<string, string> };
    expect(lock.version).toBe(1);
    expect(Object.keys(lock.files)).toEqual(["alpha/DEEPENING.md", "alpha/SKILL.md", "alpha/scripts/x.sh"]);
    expect(lock.files).toEqual(SORTED_FILES);
    expect(readFileSync(lockPath, "utf-8").endsWith("\n")).toBe(true);
  });

  it("resolves main HEAD when latest is set and fetches that sha", async () => {
    const dir = tempDir();
    const { lockPath, skillsCoreDir } = writeLock(dir, PINNED);
    const head = treeFor(HEAD);
    const { fetcher, calls } = createFetcher({
      commits: { [`https://api.github.com/repos/${REPO}/commits/main`]: HEAD },
      trees: { [head.treeUrl]: head.body },
      raw: head.raw,
    });

    const result = await syncUpstreamSkills({ lockPath, skillsCoreDir, latest: true, fetcher, token: "test-token" });

    expect(calls[0]).toEqual({
      url: `https://api.github.com/repos/${REPO}/commits/main`,
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "l1dder-skills-sync",
        Authorization: "Bearer test-token",
      },
    });
    expect(calls[1]?.url).toBe(head.treeUrl);
    expect(calls.some((call) => call.url.includes(PINNED))).toBe(false);
    expect(calls.some((call) => call.url.endsWith("/agents/openai.yaml"))).toBe(false);
    expect(result.sources[0]?.commit).toBe(HEAD);
    const lock = JSON.parse(readFileSync(lockPath, "utf-8")) as { sources: Array<{ commit: string }> };
    expect(lock.sources[0]?.commit).toBe(HEAD);
    expect(result.files["alpha/SKILL.md"]).toBe(HASH.skill);
  });

  it("resolves skills nested one folder under skills/engineering and skills/productivity", async () => {
    const dir = tempDir();
    const lockPath = join(dir, "upstream-skills.json");
    const skillsCoreDir = join(dir, "skills-core");
    writeFileSync(
      lockPath,
      `${JSON.stringify(
        {
          version: 1,
          sources: [{ repo: REPO, commit: PINNED, skills: ["grilling", "writing-for-agents"] }],
          files: {},
        },
        null,
        2,
      )}\n`,
    );
    const treeUrl = `https://api.github.com/repos/${REPO}/git/trees/${PINNED}?recursive=1`;
    const grillSkill = "grill\n";
    const grillNote = "note\n";
    const writeSkill = "write\n";
    const raw = {
      [`https://raw.githubusercontent.com/${REPO}/${PINNED}/skills/engineering/grilling/SKILL.md`]: grillSkill,
      [`https://raw.githubusercontent.com/${REPO}/${PINNED}/skills/engineering/grilling/notes.md`]: grillNote,
      [`https://raw.githubusercontent.com/${REPO}/${PINNED}/skills/engineering/grilling/agents/openai.yaml`]: "secret\n",
      [`https://raw.githubusercontent.com/${REPO}/${PINNED}/skills/productivity/writing-for-agents/SKILL.md`]: writeSkill,
      [`https://raw.githubusercontent.com/${REPO}/${PINNED}/.openclaw/skills/engineering/grilling/SKILL.md`]: "nope\n",
    };
    const { fetcher, calls } = createFetcher({
      trees: {
        [treeUrl]: {
          tree: [
            { path: "skills/engineering/grilling/SKILL.md", type: "blob" },
            { path: "skills/engineering/grilling/notes.md", type: "blob" },
            { path: "skills/engineering/grilling/agents/openai.yaml", type: "blob" },
            { path: "skills/productivity/writing-for-agents/SKILL.md", type: "blob" },
            { path: ".openclaw/skills/engineering/grilling/SKILL.md", type: "blob" },
            { path: "skills/engineering/other/SKILL.md", type: "blob" },
          ],
        },
      },
      raw,
    });

    const result = await syncUpstreamSkills({ lockPath, skillsCoreDir, fetcher, token: "" });

    expect(calls.map((call) => call.url)).toEqual([
      treeUrl,
      `https://raw.githubusercontent.com/${REPO}/${PINNED}/skills/engineering/grilling/SKILL.md`,
      `https://raw.githubusercontent.com/${REPO}/${PINNED}/skills/engineering/grilling/notes.md`,
      `https://raw.githubusercontent.com/${REPO}/${PINNED}/skills/productivity/writing-for-agents/SKILL.md`,
    ]);
    expect(readFileSync(join(skillsCoreDir, "grilling/SKILL.md"), "utf-8")).toBe(grillSkill);
    expect(readFileSync(join(skillsCoreDir, "grilling/notes.md"), "utf-8")).toBe(grillNote);
    expect(readFileSync(join(skillsCoreDir, "writing-for-agents/SKILL.md"), "utf-8")).toBe(writeSkill);
    expect(existsSync(join(skillsCoreDir, "grilling/agents"))).toBe(false);
    expect(existsSync(join(skillsCoreDir, ".openclaw"))).toBe(false);
    expect(result.fileCount).toBe(3);
    expect(Object.keys(result.files)).toEqual([
      "grilling/SKILL.md",
      "grilling/notes.md",
      "writing-for-agents/SKILL.md",
    ]);
  });

  it("fails fast when a declared skill has no SKILL.md and leaves the catalog untouched", async () => {
    const dir = tempDir();
    const { lockPath, skillsCoreDir } = writeLock(dir, PINNED);
    mkdirSync(skillsCoreDir, { recursive: true });
    writeFileSync(join(skillsCoreDir, "KEEP"), "keep");
    const treeUrl = `https://api.github.com/repos/${REPO}/git/trees/${PINNED}?recursive=1`;
    const { fetcher } = createFetcher({
      trees: { [treeUrl]: { tree: [{ path: "skills/alpha/README.md", type: "blob" }] } },
      raw: { [`https://raw.githubusercontent.com/${REPO}/${PINNED}/skills/alpha/README.md`]: "readme\n" },
    });

    await expect(syncUpstreamSkills({ lockPath, skillsCoreDir, fetcher, token: "" })).rejects.toThrow(
      `Skill "alpha" in ${REPO}@${PINNED} has no skills/alpha/SKILL.md`,
    );
    expect(readFileSync(join(skillsCoreDir, "KEEP"), "utf-8")).toBe("keep");
    expect(JSON.parse(readFileSync(lockPath, "utf-8")).files).toEqual({});
  });

  it("fails fast when the GitHub tree is truncated and leaves existing files intact", async () => {
    const dir = tempDir();
    const { lockPath, skillsCoreDir } = writeLock(dir, PINNED);
    mkdirSync(skillsCoreDir, { recursive: true });
    writeFileSync(join(skillsCoreDir, "KEEP"), "keep");
    const treeUrl = `https://api.github.com/repos/${REPO}/git/trees/${PINNED}?recursive=1`;
    const { fetcher, calls } = createFetcher({
      trees: {
        [treeUrl]: {
          tree: [{ path: "skills/alpha/SKILL.md", type: "blob" }],
          truncated: true,
        },
      },
      raw: {
        [`https://raw.githubusercontent.com/${REPO}/${PINNED}/skills/alpha/SKILL.md`]: SKILL,
      },
    });

    await expect(syncUpstreamSkills({ lockPath, skillsCoreDir, fetcher, token: "" })).rejects.toThrow(
      `GitHub tree for ${REPO}@${PINNED} is truncated`,
    );
    expect(readFileSync(join(skillsCoreDir, "KEEP"), "utf-8")).toBe("keep");
    expect(JSON.parse(readFileSync(lockPath, "utf-8")).files).toEqual({});
    expect(calls.map((call) => call.url)).toEqual([treeUrl]);
  });
});

describe("verifyUpstreamLock", () => {
  it("returns ok right after sync", async () => {
    const { lockPath, skillsCoreDir } = await syncedFixture();
    expect(verifyUpstreamLock({ lockPath, skillsCoreDir })).toEqual({ ok: true, missing: [], extra: [], mismatched: [] });
  });

  it("detects a 1-byte modification", async () => {
    const { lockPath, skillsCoreDir } = await syncedFixture();
    const file = join(skillsCoreDir, "alpha/SKILL.md");
    const bytes = readFileSync(file);
    bytes[0] = bytes[0] === 0x73 ? 0x74 : 0x73;
    writeFileSync(file, bytes);

    const result = verifyUpstreamLock({ lockPath, skillsCoreDir });
    expect(result.ok).toBe(false);
    expect(result.mismatched).toHaveLength(1);
    expect(result.mismatched[0]?.path).toBe("alpha/SKILL.md");
    expect(result.mismatched[0]?.expected).toBe(HASH.skill);
    expect(result.mismatched[0]?.actual).not.toBe(HASH.skill);
    expect(result.missing).toEqual([]);
    expect(result.extra).toEqual([]);
  });

  it("detects a deleted file and an extra untracked file", async () => {
    const { lockPath, skillsCoreDir } = await syncedFixture();
    rmSync(join(skillsCoreDir, "alpha/DEEPENING.md"));
    writeFileSync(join(skillsCoreDir, "alpha/extra.txt"), "x");
    writeFileSync(join(skillsCoreDir, ".DS_Store"), "noise");

    const result = verifyUpstreamLock({ lockPath, skillsCoreDir });
    expect(result.ok).toBe(false);
    expect(result.missing).toEqual(["alpha/DEEPENING.md"]);
    expect(result.extra).toEqual(["alpha/extra.txt"]);
    expect(result.mismatched).toEqual([]);
  });
});

describe("loadLanguageAssets skills-core", () => {
  function catalog(): string {
    const assetsDir = tempDir();
    mkdirSync(join(assetsDir, "i18n", "en", "rules"), { recursive: true });
    writeFileSync(join(assetsDir, "i18n", "en", "rules", "z.md"), "see l1dder/rules/z\n");
    writeFileSync(join(assetsDir, "i18n", "en", "rules", "a.md"), "a\n");
    return assetsDir;
  }

  it("mixes skills-core verbatim under skills/ and sorts the catalog", () => {
    const assetsDir = catalog();
    mkdirSync(join(assetsDir, "skills-core", "alpha"), { recursive: true });
    writeFileSync(join(assetsDir, "skills-core", "alpha", "SKILL.md"), "keep l1dder/GLOSSARY.md\n");

    const assets = loadLanguageAssets("en", "custom", assetsDir);

    expect(assets.map((asset) => asset.relativePath)).toEqual(["rules/a.md", "rules/z.md", "skills/alpha/SKILL.md"]);
    const core = assets.find((asset) => asset.relativePath === "skills/alpha/SKILL.md");
    expect(core?.content).toBe("keep l1dder/GLOSSARY.md\n");
    expect(core?.isStackFile).toBe(false);
    expect(assets.find((asset) => asset.relativePath === "rules/z.md")?.content).toBe("see custom/rules/z\n");
  });

  it("fails when a skills-core path collides with i18n", () => {
    const assetsDir = catalog();
    mkdirSync(join(assetsDir, "i18n", "en", "skills", "alpha"), { recursive: true });
    writeFileSync(join(assetsDir, "i18n", "en", "skills", "alpha", "SKILL.md"), "i18n\n");
    mkdirSync(join(assetsDir, "skills-core", "alpha"), { recursive: true });
    writeFileSync(join(assetsDir, "skills-core", "alpha", "SKILL.md"), "core\n");

    expect(() => loadLanguageAssets("en", "l1dder", assetsDir)).toThrow(
      'Duplicate asset path "skills/alpha/SKILL.md" between i18n/en and skills-core',
    );
  });

  it("keeps the shipped catalog sorted while skills-core is absent", () => {
    const assetsDir = tempDir();
    mkdirSync(join(assetsDir, "i18n", "ru", "rules"), { recursive: true });
    writeFileSync(join(assetsDir, "i18n", "ru", "rules", "z.md"), "z\n");
    writeFileSync(join(assetsDir, "i18n", "ru", "rules", "a.md"), "a\n");
    expect(existsSync(join(assetsDir, "skills-core"))).toBe(false);

    const assets = loadLanguageAssets("ru", "l1dder", assetsDir);

    expect(assets.map((asset) => asset.relativePath)).toEqual(["rules/a.md", "rules/z.md"]);
    expect(assets.map((asset) => asset.content)).toEqual(["a\n", "z\n"]);
  });
});
