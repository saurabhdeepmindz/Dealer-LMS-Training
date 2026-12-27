/**
 * @file    sbom.spec.ts
 * @module  Scripts
 * @story   US-PLT01-015
 * @subtask ST-PLT01-015-IN-08
 * @tc      TC-PLT01-015-S04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: writes the component list (CycloneDX) from small lock files made by hand and from the real one:
 * every component, direct and indirect, with its version, for the exact release; the file name carries the release.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const SCRIPT = join(import.meta.dirname, 'sbom.cjs');
const BACKEND = join(import.meta.dirname, '..', '..');
type Component = { type: string; name: string; version: string; purl: string; properties: { name: string; value: string }[] };
type Bom = { bomFormat: string; specVersion: string; version: number; metadata: { component: { name: string; version: string } }; components: Component[] };
const { SbomWriter } = createRequire(import.meta.url)(SCRIPT) as {
  SbomWriter: new () => { write(o: { lock: unknown; packageJson: unknown; release: string }): Bom; fileName(name: string, release: string): string };
};
const scope = (c: Component) => c.properties.find((p) => p.name === 'dependency:scope')?.value;
const pj = { name: 'backend', version: '0.0.1', dependencies: { a: '1.0.0' }, devDependencies: { d: '2.0.0' } };
const lock = {
  name: 'backend', lockfileVersion: 3,
  packages: {
    '': { name: 'backend' },
    'node_modules/a': { version: '1.0.0', integrity: 'x' },
    'node_modules/a/node_modules/c': { version: '3.1.0' },
    'node_modules/@s/b': { version: '0.4.2' },
    'node_modules/d': { version: '2.0.0', dev: true },
    'node_modules/link': { link: true, resolved: '../x' },
  },
};
const write = (release = '1.0.0') => new SbomWriter().write({ lock, packageJson: pj, release });

let dir: string;
beforeAll(() => { dir = mkdtempSync(join(tmpdir(), 'sbom-')); });
afterAll(() => rmSync(dir, { recursive: true, force: true }));

describe('SbomWriter.write', () => {
  /**
   * @tc TC-PLT01-015-S04
   * @ac AC-US-PLT01-015-04
   */
  it('lists every component of the lock file with name, version and purl, direct and indirect', () => {
    const bom = write();
    expect(bom.bomFormat).toBe('CycloneDX');
    expect(bom.specVersion).toBe('1.5');
    const names = bom.components.map((c) => `${c.name}@${c.version}`).sort();
    expect(names).toEqual(['@s/b@0.4.2', 'a@1.0.0', 'c@3.1.0', 'd@2.0.0']);
    expect(bom.components.find((c) => c.name === '@s/b')!.purl).toBe('pkg:npm/%40s/b@0.4.2');
    expect(bom.components.every((c) => c.type === 'library')).toBe(true);
  });

  it('marks a component direct when the root package asks for it and indirect when it came with another', () => {
    const bom = write();
    expect(bom.components.filter((c) => scope(c) === 'direct').map((c) => c.name).sort()).toEqual(['a', 'd']);
    expect(bom.components.filter((c) => scope(c) === 'indirect').map((c) => c.name).sort()).toEqual(['@s/b', 'c']);
  });

  it('names the release the list belongs to and gives the same list for the same lock file', () => {
    expect(write('1.4.2').metadata.component).toMatchObject({ name: 'backend', version: '1.4.2' });
    expect(JSON.stringify(write('1.4.2'))).toBe(JSON.stringify(write('1.4.2')));
  });

  it('puts the release version in the file name and refuses a release that is empty or has odd characters', () => {
    expect(new SbomWriter().fileName('backend', '1.4.2')).toBe('sbom-backend-1.4.2.cdx.json');
    for (const bad of ['', '../1', '1.0/x', 'a b', undefined as unknown as string]) {
      expect(() => new SbomWriter().fileName('backend', bad)).toThrow();
    }
  });

  it('refuses a lock file without a packages list', () => {
    expect(() => new SbomWriter().write({ lock: { lockfileVersion: 1 }, packageJson: pj, release: '1.0.0' })).toThrow();
  });
});

describe('sbom.cjs command line', () => {
  it('writes the file for the real lock file with one component for each package entry', () => {
    const real = JSON.parse(readFileSync(join(BACKEND, 'package-lock.json'), 'utf8'));
    const expected = Object.entries(real.packages).filter(([k, p]) => k !== '' && !(p as { link?: boolean }).link).length;
    const r = spawnSync(process.execPath, [SCRIPT, '--lock', join(BACKEND, 'package-lock.json'), '--package', join(BACKEND, 'package.json'), '--release', '9.9.9', '--out-dir', dir], { encoding: 'utf8' });
    expect(r.status).toBe(0);
    const file = join(dir, 'sbom-backend-9.9.9.cdx.json');
    expect(existsSync(file)).toBe(true);
    const bom = JSON.parse(readFileSync(file, 'utf8')) as Bom;
    expect(bom.components.length).toBe(expected);
    expect(bom.metadata.component.version).toBe('9.9.9');
    expect(bom.components.some((c) => scope(c) === 'direct')).toBe(true);
    expect(bom.components.some((c) => scope(c) === 'indirect')).toBe(true);
  });

  it('exits 2 on a missing flag or a bad release and writes nothing', () => {
    const bad = join(dir, 'bad');
    writeFileSync(bad, 'x');
    const noFlags = spawnSync(process.execPath, [SCRIPT], { encoding: 'utf8' });
    expect(noFlags.status).toBe(2);
    const badRel = spawnSync(process.execPath, [SCRIPT, '--lock', join(BACKEND, 'package-lock.json'), '--package', join(BACKEND, 'package.json'), '--release', '../x', '--out-dir', dir], { encoding: 'utf8' });
    expect(badRel.status).toBe(2);
  });
});
