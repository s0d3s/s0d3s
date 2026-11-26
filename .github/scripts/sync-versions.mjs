import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_REPO_ROOT = path.resolve(SCRIPT_DIR, '..', '..');

const GITHUB_OWNER = 's0d3s';
const USER_AGENT = 's0d3s-profile-version-sync/1.0 (+https://github.com/s0d3s/s0d3s)';
const CARD_RIGHT_EDGE = 426;

export const TARGET_SPECS = {
  cspa: {
    key: 'cspa',
    repo: 'capture-system-or-process-audio',
    pypi: 'capture-system-or-process-audio',
    crate: 'capture-system-or-process-audio',
    cardRelPath: 'assets/card-cspa.svg',
    cardPrefix: 'cspa',
  },
  rdi: {
    key: 'rdi',
    repo: 'rusty-desktop-icons',
    pypi: 'rusty-desktop-icons',
    crate: 'rusty-desktop-icons',
    cardRelPath: 'assets/card-rusty-desktop-icons.svg',
    cardPrefix: 'rdi',
  },
};

/**
 * Normalizes a stable release tag/version ("1.3.1" or "v1.3.1") to "v1.3.1".
 * Rejects prereleases, empty strings, or non-numeric characters so untrusted API
 * strings can never inject malformed XML or Markdown.
 */
export function normalizeStableVersion(raw) {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  const match = /^v?(\d+(?:\.\d+){1,3})$/.exec(trimmed);
  if (!match) return null;
  return `v${match[1]}`;
}

export function compareSemver(a, b) {
  const normA = normalizeStableVersion(a);
  const normB = normalizeStableVersion(b);
  if (!normA || !normB) {
    throw new Error(`Cannot compare invalid versions: ${String(a)} vs ${String(b)}`);
  }
  const partsA = normA.slice(1).split('.').map(Number);
  const partsB = normB.slice(1).split('.').map(Number);
  const len = Math.max(partsA.length, partsB.length);
  for (let i = 0; i < len; i++) {
    const diff = (partsA[i] ?? 0) - (partsB[i] ?? 0);
    if (diff !== 0) return diff > 0 ? 1 : -1;
  }
  return 0;
}

export function pickLatestStableVersion(candidates) {
  const valid = [];
  for (const [source, raw] of Object.entries(candidates ?? {})) {
    const normalized = normalizeStableVersion(raw);
    if (normalized) {
      valid.push({ source, version: normalized });
    }
  }
  if (valid.length === 0) return null;
  valid.sort((x, y) => compareSemver(y.version, x.version));
  return valid[0];
}

export function computeVersionPillGeometry(version, rightEdge = CARD_RIGHT_EDGE) {
  const normalized = normalizeStableVersion(version);
  if (!normalized) {
    throw new Error(`Invalid version for SVG pill geometry: ${String(version)}`);
  }
  let width = Math.max(62, Math.round(normalized.length * 6.8 + 24));
  if (width % 2 !== 0) width += 1;
  const x = rightEdge - width;
  const textX = x + width / 2;
  return { version: normalized, x, width, textX };
}

function replaceExactOnce(content, regex, replacer, label) {
  const matches = [...content.matchAll(regex)];
  if (matches.length !== 1) {
    throw new Error(`Expected exactly 1 match for ${label}, found ${matches.length}`);
  }
  return content.replace(regex, replacer);
}

export function extractCardCurrentVersion(svgContent, prefix) {
  const re = new RegExp(`<text id="${prefix}-version-text"[^>]*>(v\\d+(?:\\.\\d+){1,3})<\\/text>`);
  const m = re.exec(svgContent);
  return m ? normalizeStableVersion(m[1]) : null;
}

export function patchCardSvg(svgContent, prefix, rawVersion) {
  const { version, x, width, textX } = computeVersionPillGeometry(rawVersion);

  let next = replaceExactOnce(
    svgContent,
    new RegExp(`(<desc id="${prefix}-desc">[^<]*\\()v\\d+(?:\\.\\d+){1,3}(\\):)`, 'g'),
    `$1${version}$2`,
    `${prefix}-desc version`,
  );

  next = replaceExactOnce(
    next,
    new RegExp(`(<rect id="${prefix}-version-pill" )x="\\d+" y="18" width="\\d+"`, 'g'),
    `$1x="${x}" y="18" width="${width}"`,
    `${prefix}-version-pill geometry`,
  );

  next = replaceExactOnce(
    next,
    new RegExp(
      `(<text id="${prefix}-version-text" )x="[\\d.]+"( y="33\\.5"[^>]*>)v\\d+(?:\\.\\d+){1,3}(<\\/text>)`,
      'g',
    ),
    `$1x="${textX}"$2${version}$3`,
    `${prefix}-version-text label`,
  );

  return next;
}

export function patchReadme(readmeContent, { cspaVersion, rdiVersion }) {
  const cspa = normalizeStableVersion(cspaVersion);
  const rdi = normalizeStableVersion(rdiVersion);
  if (!cspa || !rdi) {
    throw new Error(`Invalid README target versions: cspa=${String(cspaVersion)}, rdi=${String(rdiVersion)}`);
  }

  let next = replaceExactOnce(
    readmeContent,
    /(> \*\*Latest Flagship Release \()`v\d+(?:\.\d+){1,3}`(\)\*\*)/g,
    `$1\`${cspa}\`$2`,
    'README Section 01 CSPA callout version',
  );

  next = replaceExactOnce(
    next,
    /(> \*\*Programmable Companion to \[`Positioner`\]\(https:\/\/github\.com\/s0d3s\/Positioner\) \()`v\d+(?:\.\d+){1,3}`(\)\*\*)/g,
    `$1\`${rdi}\`$2`,
    'README Section 01 rusty-desktop-icons callout version',
  );

  next = replaceExactOnce(
    next,
    /(\| \*\*\[capture-system-or-process-audio\]\(https:\/\/github\.com\/s0d3s\/capture-system-or-process-audio\)\*\*<br><sub><code>)v\d+(?:\.\d+){1,3}(<\/code>)/g,
    `$1${cspa}$2`,
    'README Section 02 matrix CSPA version',
  );

  next = replaceExactOnce(
    next,
    /(\| \*\*\[rusty-desktop-icons\]\(https:\/\/github\.com\/s0d3s\/rusty-desktop-icons\)\*\*<br><sub><code>)v\d+(?:\.\d+){1,3}(<\/code>)/g,
    `$1${rdi}$2`,
    'README Section 02 matrix rusty-desktop-icons version',
  );

  return next;
}

async function fetchJsonWithRetry(url, headers, attempts = 2) {
  for (let i = 0; i < attempts; i++) {
    try {
      const res = await fetch(url, {
        headers,
        signal: AbortSignal.timeout(10_000),
      });
      if (res.status === 404 || res.status === 403 || res.status === 429) {
        return null;
      }
      if (res.ok) {
        return await res.json();
      }
    } catch {
      // Retry transient network failure once
    }
  }
  return null;
}

export async function fetchTargetVersions(spec, { githubToken = process.env.GITHUB_TOKEN } = {}) {
  const baseHeaders = { 'User-Agent': USER_AGENT, Accept: 'application/json' };
  const ghHeaders = {
    Accept: 'application/vnd.github+json',
    'User-Agent': USER_AGENT,
    ...(githubToken ? { Authorization: `Bearer ${githubToken}` } : {}),
  };

  const [ghJson, pypiJson, cratesJson] = await Promise.all([
    fetchJsonWithRetry(
      `https://api.github.com/repos/${encodeURIComponent(GITHUB_OWNER)}/${encodeURIComponent(spec.repo)}/releases/latest`,
      ghHeaders,
    ),
    fetchJsonWithRetry(`https://pypi.org/pypi/${encodeURIComponent(spec.pypi)}/json`, baseHeaders),
    fetchJsonWithRetry(`https://crates.io/api/v1/crates/${encodeURIComponent(spec.crate)}`, baseHeaders),
  ]);

  const candidates = {
    github: ghJson && !ghJson.draft && !ghJson.prerelease ? ghJson.tag_name : null,
    pypi: pypiJson?.info?.version ?? null,
    crates: cratesJson?.crate?.max_stable_version ?? cratesJson?.crate?.max_version ?? null,
  };

  const resolved = pickLatestStableVersion(candidates);
  return { candidates, resolved };
}

async function writeActionsOutputs({ changed, cspa, rdi, modifiedFiles }) {
  if (process.env.GITHUB_OUTPUT) {
    const lines = [
      `changed=${changed ? 'true' : 'false'}`,
      `cspa_version=${cspa.version}`,
      `rdi_version=${rdi.version}`,
    ];
    await fs.appendFile(process.env.GITHUB_OUTPUT, `${lines.join('\n')}\n`, 'utf-8');
  }

  if (process.env.GITHUB_STEP_SUMMARY) {
    const summary = [
      '## Profile Project Version Sync',
      '',
      '| Project | Resolved Version | Winning Source | GitHub Release | PyPI | crates.io |',
      '| :--- | :--- | :--- | :--- | :--- | :--- |',
      `| \`capture-system-or-process-audio\` | \`${cspa.version}\` | \`${cspa.source}\` | \`${cspa.candidates.github ?? 'n/a'}\` | \`${cspa.candidates.pypi ?? 'n/a'}\` | \`${cspa.candidates.crates ?? 'n/a'}\` |`,
      `| \`rusty-desktop-icons\` | \`${rdi.version}\` | \`${rdi.source}\` | \`${rdi.candidates.github ?? 'n/a'}\` | \`${rdi.candidates.pypi ?? 'n/a'}\` | \`${rdi.candidates.crates ?? 'n/a'}\` |`,
      '',
      modifiedFiles.length > 0
        ? `**Updated files (${modifiedFiles.length}):** ${modifiedFiles.map((f) => `\`${f}\``).join(', ')}`
        : '**Status:** Already up to date (0 files modified).',
      '',
    ].join('\n');
    await fs.appendFile(process.env.GITHUB_STEP_SUMMARY, summary, 'utf-8');
  }
}

export async function runSync({
  repoRoot = DEFAULT_REPO_ROOT,
  dryRun = false,
  checkOnly = false,
  fallbackOnOffline = false,
} = {}) {
  const readmePath = path.join(repoRoot, 'README.md');
  const cspaCardPath = path.join(repoRoot, TARGET_SPECS.cspa.cardRelPath);
  const rdiCardPath = path.join(repoRoot, TARGET_SPECS.rdi.cardRelPath);

  const [readmeOrig, cspaCardOrig, rdiCardOrig, cspaFetch, rdiFetch] = await Promise.all([
    fs.readFile(readmePath, 'utf-8'),
    fs.readFile(cspaCardPath, 'utf-8'),
    fs.readFile(rdiCardPath, 'utf-8'),
    fetchTargetVersions(TARGET_SPECS.cspa),
    fetchTargetVersions(TARGET_SPECS.rdi),
  ]);

  const cspaFallback = extractCardCurrentVersion(cspaCardOrig, TARGET_SPECS.cspa.cardPrefix);
  const rdiFallback = extractCardCurrentVersion(rdiCardOrig, TARGET_SPECS.rdi.cardPrefix);

  const cspaResolved =
    cspaFetch.resolved ??
    (fallbackOnOffline && cspaFallback ? { version: cspaFallback, source: 'committed-fallback' } : null);
  const rdiResolved =
    rdiFetch.resolved ??
    (fallbackOnOffline && rdiFallback ? { version: rdiFallback, source: 'committed-fallback' } : null);

  if (!cspaResolved) {
    throw new Error('Failed to resolve a valid stable version for capture-system-or-process-audio');
  }
  if (!rdiResolved) {
    throw new Error('Failed to resolve a valid stable version for rusty-desktop-icons');
  }

  const cspaCardNext = patchCardSvg(cspaCardOrig, TARGET_SPECS.cspa.cardPrefix, cspaResolved.version);
  const rdiCardNext = patchCardSvg(rdiCardOrig, TARGET_SPECS.rdi.cardPrefix, rdiResolved.version);
  const readmeNext = patchReadme(readmeOrig, {
    cspaVersion: cspaResolved.version,
    rdiVersion: rdiResolved.version,
  });

  const updates = [
    { rel: TARGET_SPECS.cspa.cardRelPath, abs: cspaCardPath, prev: cspaCardOrig, next: cspaCardNext },
    { rel: TARGET_SPECS.rdi.cardRelPath, abs: rdiCardPath, prev: rdiCardOrig, next: rdiCardNext },
    { rel: 'README.md', abs: readmePath, prev: readmeOrig, next: readmeNext },
  ];

  const changed = updates.filter((u) => u.prev !== u.next);

  if (!dryRun && !checkOnly && changed.length > 0) {
    await Promise.all(changed.map((u) => fs.writeFile(u.abs, u.next, 'utf-8')));
  }

  const modifiedFiles = changed.map((u) => u.rel);
  await writeActionsOutputs({
    changed: modifiedFiles.length > 0,
    cspa: { ...cspaResolved, candidates: cspaFetch.candidates },
    rdi: { ...rdiResolved, candidates: rdiFetch.candidates },
    modifiedFiles,
  });

  console.log(
    `[sync-versions] CSPA=${cspaResolved.version} (${cspaResolved.source}), rusty-desktop-icons=${rdiResolved.version} (${rdiResolved.source}) | modified=${modifiedFiles.length}`,
  );

  if (checkOnly && modifiedFiles.length > 0) {
    throw new Error(`Out-of-sync version files: ${modifiedFiles.join(', ')}`);
  }

  return {
    changed: modifiedFiles.length > 0,
    modifiedFiles,
    cspaVersion: cspaResolved.version,
    rdiVersion: rdiResolved.version,
  };
}

const isMain =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isMain) {
  const args = new Set(process.argv.slice(2));
  runSync({
    dryRun: args.has('--dry-run'),
    checkOnly: args.has('--check'),
    fallbackOnOffline: args.has('--fallback-on-offline'),
  }).catch((err) => {
    console.error('[sync-versions] ERROR:', err.message);
    process.exit(1);
  });
}
