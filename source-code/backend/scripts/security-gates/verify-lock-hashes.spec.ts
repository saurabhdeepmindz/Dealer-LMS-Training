/**
 * @file    verify-lock-hashes.spec.ts
 * @module  Scripts
 * @story   US-PLT01-015
 * @subtask ST-PLT01-015-IN-07
 * @tc      TC-PLT01-015-S05
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: runs the lock file check on lock files written by hand and on the real one: every package needs a
 * strong hash and an address on the approved registry; a missing hash, a weak hash, another registry, plain http, or a
 * package taken from git or a folder stops the build.
 */
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const SCRIPT = join(import.meta.dirname, 'verify-lock-hashes.cjs');
const BACKEND = join(import.meta.dirname, '..', '..');
type Finding = { package: string; rule: string };
const { LockHashCheck } = createRequire(import.meta.url)(SCRIPT) as {
  LockHashCheck: new () => { run(o: { lock: unknown; registry: string }): Finding[] };
};
const REG = 'https://registry.npmjs.org/';
const SHA512 = `sha512-${'A'.repeat(86)}==`;
const pkg = (over: Record<string, unknown> = {}) => ({ version: '1.0.0', resolved: `${REG}a/-/a-1.0.0.tgz`, integrity: SHA512, ...over });
const lock = (packages: Record<string, unknown>, lockfileVersion = 3) => ({ name: 'x', lockfileVersion, packages: { '': { name: 'x' }, ...packages } });
const run = (l: unknown): Finding[] => new LockHashCheck().run({ lock: l, registry: REG });

let dir: string;
beforeAll(() => { dir = mkdtempSync(join(tmpdir(), 'lockhash-')); });
afterAll(() => rmSync(dir, { recursive: true, force: true }));

describe('LockHashCheck.run', () => {
  /**
   * @tc TC-PLT01-015-S05
   * @ac AC-US-PLT01-015-05
   * @owasp A06 AC-SEC-PLT-37
   * Given a build, when dependencies are installed, then they come only from the approved registry, are installed
   * from the lock file, and a package whose hash does not match stops the build.
   */
  it('TC-PLT01-015-S05 passes a lock file whose packages all have a strong hash and an approved address', () => {
    expect(run(lock({ 'node_modules/a': pkg(), 'node_modules/b': pkg({ integrity: 'sha256-' + 'B'.repeat(43) + '=' }), 'node_modules/c': pkg({ dev: true }) }))).toEqual([]);
  });

  it.each([
    ['no hash', { integrity: undefined }, 'missing-integrity'],
    ['an empty hash', { integrity: '' }, 'missing-integrity'],
    ['a weak hash (sha1)', { integrity: 'sha1-' + 'C'.repeat(27) + '=' }, 'weak-integrity'],
    ['a hash that is not a hash', { integrity: 'trust-me' }, 'weak-integrity'],
    ['no address', { resolved: undefined }, 'missing-resolved'],
    ['another registry', { resolved: 'https://registry.evil.example/a/-/a-1.0.0.tgz' }, 'registry-not-approved'],
    ['a look-alike registry', { resolved: 'https://registry.npmjs.org.evil.example/a.tgz' }, 'registry-not-approved'],
    ['plain http', { resolved: 'http://registry.npmjs.org/a/-/a-1.0.0.tgz' }, 'registry-not-approved'],
    ['a git address', { resolved: 'git+ssh://git@github.com/x/a.git#abc' }, 'registry-not-approved'],
    ['a folder address', { resolved: 'file:../a' }, 'registry-not-approved'],
  ])('TC-PLT01-015-S05 stops the build for a package with %s', (_n, over, rule) => {
    expect(run(lock({ 'node_modules/a': pkg(over) }))).toEqual([{ package: 'node_modules/a', rule }]);
  });

  it('TC-PLT01-015-S05 names every bad package, in the order of the file', () => {
    const f = run(lock({ 'node_modules/a': pkg({ integrity: undefined }), 'node_modules/b': pkg(), 'node_modules/c': pkg({ resolved: 'http://x/c.tgz' }) }));
    expect(f.map((x) => `${x.package} ${x.rule}`)).toEqual(['node_modules/a missing-integrity', 'node_modules/c registry-not-approved']);
  });

  it('does not judge a linked package of the workspace (it is a folder of this repository, not a download)', () => {
    expect(run(lock({ 'node_modules/mine': { resolved: 'libs/mine', link: true } }))).toEqual([]);
  });

  it('refuses a lock file that is too old to carry hashes, or that is not a lock file', () => {
    expect(() => run(lock({}, 1))).toThrow(/lock file/);
    for (const bad of [null, {}, { lockfileVersion: 3 }, { lockfileVersion: 3, packages: [] }, 'x']) expect(() => run(bad)).toThrow(/lock file/);
  });

  it('TC-PLT01-015-S05 passes the real lock file of the back end', () => {
    const r = spawnSync(process.execPath, [SCRIPT, '--lock', join(BACKEND, 'package-lock.json'), '--npmrc', join(BACKEND, '.npmrc')], { encoding: 'utf8' });
    expect(r.stdout).toContain('Lock file check: PASS');
    expect(r.status).toBe(0);
  });
});

describe('verify-lock-hashes command', () => {
  const cli = (args: string[]) => spawnSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8' });
  const file = (name: string, text: string): string => { const f = join(dir, name); writeFileSync(f, text); return f; };

  it('exits 1 and names the package when a hash is missing, 2 when a file cannot be read or the registry is not set', () => {
    const npmrc = file('rc1', `registry=${REG}\n`);
    const bad = cli(['--lock', file('l1.json', JSON.stringify(lock({ 'node_modules/a': pkg({ integrity: undefined }) }))), '--npmrc', npmrc]);
    expect(bad.status).toBe(1);
    expect(bad.stdout).toContain('node_modules/a missing-integrity');
    expect(cli(['--lock', join(dir, 'nope.json'), '--npmrc', npmrc]).status).toBe(2);
    expect(cli(['--lock', file('l2.json', 'not json'), '--npmrc', npmrc]).status).toBe(2);
    expect(cli(['--lock', file('l3.json', JSON.stringify(lock({}))), '--npmrc', file('rc2', '# nothing\n')]).status).toBe(2);
    expect(cli([]).status).toBe(2);
  });
});
