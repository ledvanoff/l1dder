#!/usr/bin/env node
/**
 * scripts/sync-upstream-skills.mjs
 *
 * Downloads verbatim upstream skills into `assets/skills-core/` and records
 * sha256 hashes in `assets/upstream-skills.json`.
 *
 *   node scripts/sync-upstream-skills.mjs            # pinned commits
 *   node scripts/sync-upstream-skills.mjs --latest   # or LATEST=1
 *   node scripts/sync-upstream-skills.mjs --check    # offline sha256 check
 */
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");

/**
 * @param {string | undefined} token
 */
function githubHeaders(token) {
  /** @type {Record<string, string>} */
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "l1dder-skills-sync",
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

/**
 * @param {string} lockPath
 */
function readLock(lockPath) {
  const lock = JSON.parse(readFileSync(lockPath, "utf-8"));
  if (lock === null || typeof lock !== "object" || Array.isArray(lock)) {
    throw new Error("upstream-skills lock must be an object");
  }
  if (lock.version !== 1) throw new Error("upstream-skills lock version must be 1");
  if (!Array.isArray(lock.sources)) throw new Error("upstream-skills lock sources must be an array");
  if (lock.files === null || typeof lock.files !== "object" || Array.isArray(lock.files)) {
    throw new Error("upstream-skills lock files must be an object");
  }
  for (const [path, hash] of Object.entries(lock.files)) {
    if (typeof hash !== "string") throw new Error(`upstream-skills lock files["${path}"] must be a string`);
  }
  for (const source of lock.sources) {
    if (
      source === null ||
      typeof source !== "object" ||
      typeof source.repo !== "string" ||
      typeof source.commit !== "string" ||
      !Array.isArray(source.skills) ||
      source.skills.some((skill) => typeof skill !== "string")
    ) {
      throw new Error("upstream-skills lock source must have repo, commit and skills");
    }
  }
  return lock;
}

/**
 * @param {string} absDir
 * @param {string} relPrefix
 * @param {Record<string, string>} out
 */
function walkHashes(absDir, relPrefix, out) {
  if (!existsSync(absDir)) return out;
  for (const entry of readdirSync(absDir).sort()) {
    if (entry === ".DS_Store") continue;
    const absPath = join(absDir, entry);
    const relPath = relPrefix === "" ? entry : `${relPrefix}/${entry}`;
    const stat = statSync(absPath);
    if (stat.isDirectory()) walkHashes(absPath, relPath, out);
    else if (stat.isFile()) out[relPath] = createHash("sha256").update(readFileSync(absPath)).digest("hex");
  }
  return out;
}

/**
 * @param {{ lockPath: string, skillsCoreDir: string }} options
 */
export function verifyUpstreamLock({ lockPath, skillsCoreDir }) {
  const lock = readLock(lockPath);
  const actual = walkHashes(skillsCoreDir, "", {});
  /** @type {string[]} */
  const missing = [];
  /** @type {string[]} */
  const extra = [];
  /** @type {Array<{ path: string, expected: string, actual: string }>} */
  const mismatched = [];
  for (const path of Object.keys(lock.files).sort()) {
    const expected = lock.files[path];
    if (!(path in actual)) missing.push(path);
    else if (actual[path] !== expected) mismatched.push({ path, expected, actual: actual[path] });
  }
  for (const path of Object.keys(actual).sort()) {
    if (!(path in lock.files)) extra.push(path);
  }
  return {
    ok: missing.length === 0 && extra.length === 0 && mismatched.length === 0,
    missing,
    extra,
    mismatched,
  };
}

/**
 * Exact `skills/<skill>/` wins. Otherwise exactly one `skills/<segment>/<skill>/`.
 * Paths outside `skills/` and anything under `.openclaw/` are not candidates.
 * @param {Array<{ path?: unknown, type?: unknown }>} tree
 * @param {string} skill
 * @param {string} repo
 * @param {string} commit
 */
function resolveSkillPrefix(tree, skill, repo, commit) {
  const exact = `skills/${skill}/SKILL.md`;
  const blobs = tree.filter(
    (entry) =>
      entry?.type === "blob" &&
      typeof entry.path === "string" &&
      !entry.path.split("/").includes(".openclaw"),
  );
  if (blobs.some((entry) => entry.path === exact)) return `skills/${skill}/`;

  const nested = blobs.filter((entry) => {
    const parts = entry.path.split("/");
    return parts.length === 4 && parts[0] === "skills" && parts[2] === skill && parts[3] === "SKILL.md";
  });
  if (nested.length === 0) {
    throw new Error(`Skill "${skill}" in ${repo}@${commit} has no skills/${skill}/SKILL.md`);
  }
  if (nested.length > 1) {
    const paths = nested.map((entry) => entry.path).sort();
    throw new Error(`Skill "${skill}" in ${repo}@${commit} matches multiple folders: ${paths.join(", ")}`);
  }
  return nested[0].path.slice(0, -"SKILL.md".length);
}

/**
 * @param {typeof fetch} fetcher
 * @param {string} url
 * @param {string | undefined} token
 */
async function fetchJson(fetcher, url, token) {
  const res = await fetcher(url, { headers: githubHeaders(token) });
  if (!res.ok) throw new Error(`GitHub request failed (${res.status}): ${url}`);
  return res.json();
}

/**
 * @param {{ lockPath: string, skillsCoreDir: string, latest?: boolean, fetcher?: typeof fetch, token?: string }} options
 */
export async function syncUpstreamSkills({
  lockPath,
  skillsCoreDir,
  latest = false,
  fetcher = globalThis.fetch,
  token = process.env.GITHUB_TOKEN,
}) {
  const lock = readLock(lockPath);
  /** @type {Map<string, Buffer>} */
  const downloaded = new Map();
  const nextSources = [];

  for (const source of lock.sources) {
    let commit = source.commit;
    if (latest) {
      const head = await fetchJson(fetcher, `https://api.github.com/repos/${source.repo}/commits/main`, token);
      const sha = head?.sha;
      if (typeof sha !== "string" || !/^[0-9a-f]{40}$/i.test(sha)) {
        throw new Error(`GitHub commits/main for ${source.repo} did not return a 40-char sha`);
      }
      commit = sha;
    }

    const treeUrl = `https://api.github.com/repos/${source.repo}/git/trees/${commit}?recursive=1`;
    const treeBody = await fetchJson(fetcher, treeUrl, token);
    if (!Array.isArray(treeBody?.tree)) throw new Error(`GitHub tree for ${source.repo}@${commit} has no tree array`);
    if (treeBody.truncated === true) throw new Error(`GitHub tree for ${source.repo}@${commit} is truncated`);

    for (const skill of source.skills) {
      const prefix = resolveSkillPrefix(treeBody.tree, skill, source.repo, commit);
      const blobs = treeBody.tree.filter(
        (entry) =>
          entry?.type === "blob" &&
          typeof entry.path === "string" &&
          entry.path.startsWith(prefix) &&
          !entry.path.includes("/agents/") &&
          !entry.path.split("/").includes(".DS_Store"),
      );
      const hasSkillMd = blobs.some((entry) => entry.path === `${prefix}SKILL.md`);
      if (blobs.length === 0 || !hasSkillMd) {
        throw new Error(`Skill "${skill}" in ${source.repo}@${commit} has no skills/${skill}/SKILL.md`);
      }
      for (const entry of blobs) {
        const rel = `${skill}/${entry.path.slice(prefix.length)}`;
        if (rel.split("/").includes("..") || rel.startsWith("/")) {
          throw new Error(`Refusing unsafe skill path "${rel}"`);
        }
        if (downloaded.has(rel)) throw new Error(`Duplicate skill file "${rel}"`);
        const rawUrl = `https://raw.githubusercontent.com/${source.repo}/${commit}/${entry.path}`;
        const res = await fetcher(rawUrl, { headers: githubHeaders(token) });
        if (!res.ok) throw new Error(`GitHub raw download failed (${res.status}): ${rawUrl}`);
        downloaded.set(rel, Buffer.from(await res.arrayBuffer()));
      }
    }
    nextSources.push({ ...source, commit });
  }

  rmSync(skillsCoreDir, { recursive: true, force: true });
  /** @type {Record<string, string>} */
  const files = {};
  for (const rel of [...downloaded.keys()].sort()) {
    const bytes = downloaded.get(rel);
    if (bytes === undefined) continue;
    const absPath = join(skillsCoreDir, rel);
    mkdirSync(dirname(absPath), { recursive: true });
    writeFileSync(absPath, bytes);
    files[rel] = createHash("sha256").update(bytes).digest("hex");
  }

  writeFileSync(lockPath, `${JSON.stringify({ version: lock.version, sources: nextSources, files }, null, 2)}\n`);
  return { sources: nextSources, fileCount: Object.keys(files).length, files };
}

const isMain = Boolean(process.argv[1]) && fileURLToPath(import.meta.url) === resolve(process.argv[1]);

if (isMain) {
  const lockPath = join(repoRoot, "assets", "upstream-skills.json");
  const skillsCoreDir = join(repoRoot, "assets", "skills-core");
  const latest = process.argv.includes("--latest") || process.env.LATEST === "1";
  if (process.argv.includes("--check")) {
    const result = verifyUpstreamLock({ lockPath, skillsCoreDir });
    if (!result.ok) {
      console.error(JSON.stringify({ missing: result.missing, extra: result.extra, mismatched: result.mismatched }, null, 2));
      process.exit(1);
    }
  } else {
    const result = await syncUpstreamSkills({ lockPath, skillsCoreDir, latest });
    console.log(`skills-sync: ${result.fileCount} files`);
  }
}
