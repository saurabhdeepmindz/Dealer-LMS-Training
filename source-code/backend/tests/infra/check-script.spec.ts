/**
 * @file    check-script.spec.ts
 * @module  Tests
 * @story   DEF-PLT-012
 *
 * In plain words: the project gate must run the front-end unit tests. It must name a script the front end has, and must
 * not skip it quietly when the script is missing.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = join(import.meta.dirname, '..', '..', '..');
const step = readFileSync(join(ROOT, 'scripts', 'check.sh'), 'utf8').split(/\r?\n/).find((line) => line.includes('step "tests (front end)"')) ?? '';
const scripts = (JSON.parse(readFileSync(join(ROOT, 'frontend', 'package.json'), 'utf8')) as { scripts: Record<string, string> }).scripts;

describe('DEF-PLT-012 the gate runs the front-end unit tests', () => {
  it('names a script the front end has', () => {
    const named = /npm run ([\w:-]+)/.exec(step)?.[1];
    expect(named).toBe('test:unit');
    expect(scripts).toHaveProperty([named!]);
  });

  it('fails, and does not skip, when the script cannot run', () => {
    expect(step).not.toContain('--if-present');
  });
});

describe('DEF-PLT-012 no step of the gate is skipped quietly', () => {
  it('no step runs a script only if it is there', () => {
    expect(readFileSync(join(ROOT, 'scripts', 'check.sh'), 'utf8')).not.toContain('--if-present');
  });
});
