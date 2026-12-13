export function verifyUpstreamLock(options: { lockPath: string; skillsCoreDir: string }): {
  ok: boolean;
  missing: string[];
  extra: string[];
  mismatched: Array<{ path: string; expected: string; actual: string }>;
};

export function syncUpstreamSkills(options: {
  lockPath: string;
  skillsCoreDir: string;
  latest?: boolean;
  fetcher?: (url: string, init?: { headers?: Record<string, string> }) => Promise<{
    ok: boolean;
    status: number;
    json: () => Promise<{ sha?: string; tree?: Array<{ path?: string; type?: string }>; truncated?: boolean }>;
    arrayBuffer: () => Promise<ArrayBuffer>;
  }>;
  token?: string;
}): Promise<{
  sources: Array<{ repo: string; commit: string; skills: string[] }>;
  fileCount: number;
  files: Record<string, string>;
}>;
