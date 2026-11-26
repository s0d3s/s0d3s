import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import {
  compareSemver,
  computeVersionPillGeometry,
  extractCardCurrentVersion,
  normalizeStableVersion,
  patchCardSvg,
  patchReadme,
  pickLatestStableVersion,
} from './sync-versions.mjs';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(SCRIPT_DIR, '..', '..');

test('normalizeStableVersion accepts valid numeric tags and rejects prereleases/injections', () => {
  assert.equal(normalizeStableVersion('1.3.1'), 'v1.3.1');
  assert.equal(normalizeStableVersion('v0.2.30'), 'v0.2.30');
  assert.equal(normalizeStableVersion('  2.14.0.1  '), 'v2.14.0.1');

  assert.equal(normalizeStableVersion(''), null);
  assert.equal(normalizeStableVersion('v1.4.0-rc.1'), null);
  assert.equal(normalizeStableVersion('v1.4.0<script>'), null);
  assert.equal(normalizeStableVersion('latest'), null);
});

test('compareSemver & pickLatestStableVersion select highest numerical release across registries', () => {
  assert.equal(compareSemver('v1.10.0', 'v1.9.9'), 1);
  assert.equal(compareSemver('0.2.30', 'v0.2.30'), 0);
  assert.equal(compareSemver('v0.2.9', 'v0.2.30'), -1);

  const picked = pickLatestStableVersion({
    github: 'v1.3.1',
    pypi: '1.4.0',
    crates: '1.3.2-alpha.1',
  });
  assert.deepEqual(picked, { source: 'pypi', version: 'v1.4.0' });
});

test('computeVersionPillGeometry right-aligns to x=426 with integer center textX', () => {
  const g6 = computeVersionPillGeometry('v1.3.1');
  assert.equal(g6.width, 66);
  assert.equal(g6.x, 360);
  assert.equal(g6.textX, 393);
  assert.equal(g6.x + g6.width, 426);

  const g7 = computeVersionPillGeometry('v0.2.30');
  assert.equal(g7.width, 72);
  assert.equal(g7.x, 354);
  assert.equal(g7.textX, 390);
  assert.equal(g7.x + g7.width, 426);

  const g9 = computeVersionPillGeometry('v12.10.24');
  assert.equal(g9.x + g9.width, 426);
  assert.equal(Number.isInteger(g9.textX), true);
});

test('patchCardSvg & patchReadme cleanly round-trip real repository files', async () => {
  const [cspaSvg, rdiSvg, readme] = await Promise.all([
    fs.readFile(path.join(REPO_ROOT, 'assets/card-cspa.svg'), 'utf-8'),
    fs.readFile(path.join(REPO_ROOT, 'assets/card-rusty-desktop-icons.svg'), 'utf-8'),
    fs.readFile(path.join(REPO_ROOT, 'README.md'), 'utf-8'),
  ]);

  const origCspaVer = extractCardCurrentVersion(cspaSvg, 'cspa');
  const origRdiVer = extractCardCurrentVersion(rdiSvg, 'rdi');
  assert.ok(origCspaVer);
  assert.ok(origRdiVer);

  const upgradedCspa = patchCardSvg(cspaSvg, 'cspa', 'v2.10.4');
  assert.match(upgradedCspa, /\(v2\.10\.4\):/);
  assert.match(upgradedCspa, /id="cspa-version-text"[^>]*>v2\.10\.4<\/text>/);
  assert.equal(patchCardSvg(upgradedCspa, 'cspa', origCspaVer), cspaSvg);

  const upgradedRdi = patchCardSvg(rdiSvg, 'rdi', 'v1.0.0');
  assert.match(upgradedRdi, /\(v1\.0\.0\):/);
  assert.match(upgradedRdi, /id="rdi-version-text"[^>]*>v1\.0\.0<\/text>/);
  assert.equal(patchCardSvg(upgradedRdi, 'rdi', origRdiVer), rdiSvg);

  const upgradedReadme = patchReadme(readme, { cspaVersion: 'v2.10.4', rdiVersion: 'v1.0.0' });
  assert.match(upgradedReadme, /Latest Flagship Release \(`v2\.10\.4`\)/);
  assert.match(upgradedReadme, /Programmable Companion to \[`Positioner`\][^\n]*\(`v1\.0\.0`\)/);
  assert.match(upgradedReadme, /capture-system-or-process-audio\)\*\*<br><sub><code>v2\.10\.4<\/code>/);
  assert.match(upgradedReadme, /rusty-desktop-icons\)\*\*<br><sub><code>v1\.0\.0<\/code>/);
  assert.equal(
    patchReadme(upgradedReadme, { cspaVersion: origCspaVer, rdiVersion: origRdiVer }),
    readme,
  );
});

test('patchReadme & patchCardSvg fail fast when expected anchors are missing', () => {
  assert.throws(() => patchCardSvg('<svg></svg>', 'cspa', 'v1.0.0'), /Expected exactly 1 match/);
  assert.throws(
    () => patchReadme('# Empty README', { cspaVersion: 'v1.0.0', rdiVersion: 'v1.0.0' }),
    /Expected exactly 1 match/,
  );
});
