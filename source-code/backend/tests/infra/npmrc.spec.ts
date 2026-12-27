/**
 * @file    npmrc.spec.ts
 * @module  Tests
 * @subtask ST-PLT01-015-IN-06
 * @story   US-PLT01-015
 * @tc      TC-PLT01-015-S03, TC-PLT01-015-S05
 *
 * In plain words: reads backend/.npmrc and the lock file next to it and checks that packages come only from the one
 * approved registry over a checked connection, that the lock file is used, that new versions are saved exactly,
 * and that no login is written in the file.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const BACKEND = join(import.meta.dirname, '..', '..');
const raw = readFileSync(join(BACKEND, '.npmrc'), 'utf8');
const settings = new Map(
  raw.split('\n').map((l) => l.trim()).filter((l) => l !== '' && !l.startsWith('#') && !l.startsWith(';')).map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim()] as const),
);
const lock = JSON.parse(readFileSync(join(BACKEND, 'package-lock.json'), 'utf8')) as { lockfileVersion: number; packages: Record<string, { resolved?: string; integrity?: string; link?: boolean }> };

describe('.npmrc (RegistryPolicy)', () => {
  /**
   * @tc TC-PLT01-015-S05
   * @ac AC-US-PLT01-015-05
   * @owasp A06 AC-SEC-PLT-37
   * Given a build, when dependencies are installed, then they come only from the approved registry, are installed from
   * the lock file, and a package whose hash does not match stops the build.
   */
  it('TC-PLT01-015-S05 names one approved registry over https and no other registry for any scope', () => {
    expect(settings.get('registry')).toBe('https://registry.npmjs.org/');
    expect([...settings.keys()].filter((k) => /:registry$/.test(k))).toEqual([]);
    expect(settings.get('strict-ssl')).not.toBe('false');
  });

  it('TC-PLT01-015-S05 holds no login: no auth token, no password, no user name', () => {
    expect(raw).not.toMatch(/_authToken|_auth\b|_password|username|email\s*=/i);
    expect(raw).not.toMatch(/\$\{[A-Z_]*TOKEN[A-Z_]*\}/);
  });

  it('TC-PLT01-015-S05 uses the lock file, and the lock file has a hash and an approved address for every package', () => {
    expect(settings.get('package-lock')).toBe('true');
    expect(lock.lockfileVersion).toBeGreaterThanOrEqual(2);
    const entries = Object.entries(lock.packages).filter(([name, p]) => name !== '' && !p.link);
    expect(entries.length).toBeGreaterThan(0);
    for (const [name, p] of entries) {
      expect(p.integrity, name).toMatch(/^sha(256|384|512)-/);
      expect(p.resolved, name).toMatch(/^https:\/\/registry\.npmjs\.org\//);
    }
  });

  /**
   * @tc TC-PLT01-015-S03
   * @ac AC-US-PLT01-015-03
   * @owasp A06 AC-SEC-PLT-35
   * Given the dependency files, when they are read, then versions are locked and updates are done on a schedule.
   */
  it('TC-PLT01-015-S03 saves a new dependency with its exact version and refuses an engine that does not fit', () => {
    expect(settings.get('save-exact')).toBe('true');
    expect(settings.get('engine-strict')).toBe('true');
  });

  it('keeps the header tags of the pseudo-code and the built status', () => {
    expect(raw).toMatch(/# @subtask ST-PLT01-015-IN-06/);
    expect(raw).toMatch(/# @status\s+built/);
    expect(raw).toMatch(/# @owasp A06 AC-SEC-PLT-37/);
  });
});
