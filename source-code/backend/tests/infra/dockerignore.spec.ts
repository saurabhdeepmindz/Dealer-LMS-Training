/**
 * @file    dockerignore.spec.ts
 * @module  Tests
 * @subtask ST-PLT01-015-IN-03
 * @story   US-PLT01-015
 * @tc      TC-PLT01-015-S01
 *
 * In plain words: reads .dockerignore and checks that settings files, keys, the version history, test results,
 * logs and the folders that are made by the build never enter an image; and that nothing in the list brings
 * them back. Docker is NOT run here (no binary).
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const raw = readFileSync(join(import.meta.dirname, '..', '..', '..', '.dockerignore'), 'utf8');
const lines = raw.split('\n').map((l) => l.trim()).filter((l) => l !== '' && !l.startsWith('#'));

/** Docker matches a pattern from the root of the build folder; `**` crosses folders, `*` and `?` stay inside one. */
const toRegex = (pattern: string): RegExp => {
  let out = '';
  for (let i = 0; i < pattern.length; i++) {
    if (pattern.startsWith('**/', i)) { out += '(?:.*/)?'; i += 2; }
    else if (pattern[i] === '*') out += '[^/]*';
    else if (pattern[i] === '?') out += '[^/]';
    else out += pattern[i].replace(/[.+^${}()|[\]\\]/g, '\\$&');
  }
  return new RegExp(`^${out}(?:/.*)?$`);
};
const covers = (path: string): boolean => lines.filter((l) => !l.startsWith('!')).some((p) => toRegex(p).test(path));

describe('.dockerignore (ImageIgnoreRules)', () => {
  /**
   * @tc TC-PLT01-015-S01
   * @ac AC-US-PLT01-015-01
   * @owasp A02 AC-SEC-PLT-09
   * Given the build images, when they are scanned, then no secret, key, token or password is found.
   */
  it.each([
    '.env', '.env.local', '.env.production', 'backend/.env', 'backend/config/production.env', 'server.pem', 'backend/keys/id.key',
    'backend/.npmrc', '.git/config', '.gitleaks.toml', 'backend/node_modules/x/index.js', 'backend/dist/main.js',
    'backend/test-results/run.log', 'test-results/a.txt', 'backend/coverage/lcov.info', 'run.log', 'backend/storage/uploads/a.pdf',
    'docs/readme.md', 'Jenkinsfile',
  ])('TC-PLT01-015-S01 keeps %s out of the image', (path) => {
    expect(covers(path), path).toBe(true);
  });

  it('TC-PLT01-015-S01 still lets the application files in', () => {
    for (const path of ['backend/package.json', 'backend/package-lock.json', 'backend/libs/core/src/index.ts', 'backend/src/main.ts', 'docker/Dockerfile.base']) {
      expect(covers(path), path).toBe(false);
    }
  });

  it('TC-PLT01-015-S01 never brings a secret file back with a "!" line', () => {
    expect(lines.filter((l) => l.startsWith('!'))).toEqual([]);
  });

  it('TC-PLT01-015-S01 leaves the example settings file out too: the service reads its settings from the environment', () => {
    expect(covers('backend/config/settings.example.env')).toBe(true);
  });

  it('keeps the header tags of the pseudo-code and the built status', () => {
    expect(raw).toMatch(/# @subtask ST-PLT01-015-IN-03/);
    expect(raw).toMatch(/# @status\s+built/);
    expect(raw).toMatch(/# @ac\s+AC-US-PLT01-015-01/);
  });
});
