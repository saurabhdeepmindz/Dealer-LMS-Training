/**
 * @file    random-rules.yml.spec.ts
 * @module  Tests
 * @story   US-PLT01-008
 * @subtask ST-PLT01-008-IN-01
 * @tc      TC-PLT01-008-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the Semgrep rule file that refuses a weak random call is well formed, and the code of the platform
 * holds no weak random call (the same check made by hand, because Semgrep is not run in this sprint).
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { describe, expect, it } from 'vitest';

const BACKEND = join(import.meta.dirname, '..', '..');
const raw = readFileSync(join(BACKEND, '..', 'infra', 'semgrep', 'random-rules.yml'), 'utf8');
const yaml = raw.split('\n').filter((l) => !l.trim().startsWith('#')).join('\n');

const BANNED = [/\bMath\.random\s*\(/, /\bpseudoRandomBytes\b/, /=\s*String\(Date\.now\(\)\)/, /=\s*Date\.now\(\)\.toString/];
function* walk(dir: string): Generator<string> {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) yield* walk(full);
    else yield full;
  }
}

describe('random-rules.yml (SemgrepRandomRules)', () => {
  it('TC-PLT01-008-S02 has a rule that stops Math.random', () => {
    expect(yaml).toMatch(/-\s+id:\s+weak-random-math-random/);
    expect(yaml).toMatch(/pattern:\s+Math\.random\(\)/);
    expect(yaml).toMatch(/languages:\s*\[typescript, javascript\]/);
  });

  it('TC-PLT01-008-S02 has a rule that stops pseudoRandomBytes and a token or byte request below the minimum', () => {
    expect(yaml).toMatch(/-\s+id:\s+weak-random-short-or-deprecated/);
    expect(yaml).toContain('pseudoRandomBytes(...)');
    expect(yaml).toMatch(/metavariable-comparison:[\s\S]*?comparison:\s*\$N < 16/);
    expect(yaml).toContain('$R.token($N)');
  });

  it('has a rule that stops a time value used as a token', () => {
    expect(yaml).toMatch(/-\s+id:\s+weak-random-time-as-token/);
    expect(yaml).toContain('Date.now()');
  });

  it('gives each rule an id, severity ERROR, a message that says what to do, and the OWASP tag; excludes only tests and tools', () => {
    const ids = [...yaml.matchAll(/-\s+id:\s+(\S+)/g)].map((m) => m[1]);
    expect(ids).toEqual(['weak-random-math-random', 'weak-random-short-or-deprecated', 'weak-random-time-as-token']);
    expect((yaml.match(/severity:\s+ERROR/g) ?? []).length).toBe(3);
    expect((yaml.match(/message:/g) ?? []).length).toBe(3);
    expect((yaml.match(/owasp:\s*\n\s*-\s*A02:2021 /g) ?? []).length).toBe(3);
    expect((yaml.match(/criterion:\s+AC-SEC-PLT-12/g) ?? []).length).toBe(3);
    expect(yaml).toMatch(/exclude:[\s\S]*?"\*\*\/\*\.spec\.ts"/);
    expect(yaml).not.toMatch(/exclude:[\s\S]*?"(apps|libs)\/\*\*"/);
  });

  it('TC-PLT01-008-S02 the same check by hand: no source file of apps, libs or config holds a weak random call', () => {
    const found: string[] = [];
    for (const dir of ['apps', 'libs', 'config', 'src']) {
      const root = join(BACKEND, dir);
      try {
        statSync(root);
      } catch {
        continue;
      }
      for (const file of walk(root)) {
        const rel = relative(BACKEND, file).split(sep).join('/');
        if (!/\.(ts|js|cjs|mjs)$/.test(rel) || /\.spec\.ts$/.test(rel)) continue;
        const text = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
        if (BANNED.some((re) => re.test(text))) found.push(rel);
      }
    }
    expect(found).toEqual([]);
  });

  it('keeps the header tags of the pseudo-code and the built status', () => {
    expect(raw).toMatch(/# @subtask ST-PLT01-008-IN-01/);
    expect(raw).toMatch(/# @status\s+built/);
    expect(raw).toMatch(/# @owasp A02 AC-SEC-PLT-12/);
  });
});
