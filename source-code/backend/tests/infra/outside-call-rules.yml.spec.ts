/**
 * @file    outside-call-rules.yml.spec.ts
 * @module  Tests
 * @subtask ST-PLT01-016-IN-01
 * @story   US-PLT01-016
 * @tc      TC-PLT01-016-S01
 *
 * In plain words: reads infra/semgrep/outside-call-rules.yml and checks that its rules forbid a direct outside call
 * outside the client and a destination that is not a fixed name; and runs the same check by hand on the source of
 * the apps and libraries, because Semgrep is NOT run here (decision L-38: it needs a vendored rule set).
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { describe, expect, it } from 'vitest';

const BACKEND = join(import.meta.dirname, '..', '..');
const raw = readFileSync(join(BACKEND, '..', 'infra', 'semgrep', 'outside-call-rules.yml'), 'utf8');
const yaml = raw.split('\n').filter((l) => !l.trim().startsWith('#')).join('\n');

const ALLOWED_FILES = ['libs/messaging/src/services/outside-call-client.service.ts'];
const BANNED = [/\bfetch\s*\(/, /\baxios\b/, /\bgot\s*\(/, /from\s+['"](node:)?https?['"]/, /\brequire\(\s*['"](node:)?https?['"]\s*\)/, /\bXMLHttpRequest\b/, /\bundici\b/];
function* walk(dir: string): Generator<string> {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) yield* walk(full);
    else yield full;
  }
}

describe('outside-call-rules.yml (SemgrepOutsideCallRules)', () => {
  /**
   * @tc TC-PLT01-016-S01
   * @ac AC-US-PLT01-016-01
   * @owasp A10 AC-SEC-PLT-60
   * Given the server would fetch an address, when the code is scanned, then only the outside call client does it.
   */
  it('TC-PLT01-016-S01 has a rule that stops a direct outside call anywhere but in the client', () => {
    expect(yaml).toMatch(/-\s+id:\s+outside-call-outside-client/);
    for (const call of ['fetch(...)', 'axios', 'http.request', 'https.request', 'http.get', 'https.get']) expect(yaml).toContain(call);
    expect(yaml).toMatch(/severity:\s+ERROR/);
    expect(yaml).toMatch(/languages:\s*\[typescript, javascript\]/);
    expect(yaml).toContain('libs/messaging/src/services/outside-call-client.service.ts');
  });

  it('TC-PLT01-016-S01 has a rule that stops a destination that is not a fixed name', () => {
    expect(yaml).toMatch(/-\s+id:\s+outside-call-destination-not-a-name/);
    expect(yaml).toMatch(/pattern-not:\s*\$CLIENT\.call\("\.\.\.", \.\.\.\)/);
    expect(yaml).toMatch(/metavariable-regex:[\s\S]*?metavariable:\s*\$CLIENT[\s\S]*?regex:/);
  });

  it('gives each rule an id, a message that says what to do, the OWASP tag and excludes only tests and tools', () => {
    const ids = [...yaml.matchAll(/-\s+id:\s+(\S+)/g)].map((m) => m[1]);
    expect(ids).toEqual(['outside-call-outside-client', 'outside-call-destination-not-a-name']);
    expect((yaml.match(/message:/g) ?? []).length).toBe(2);
    expect((yaml.match(/owasp:\s*\n\s*-\s*A10:2021 /g) ?? []).length).toBe(2);
    expect(yaml).toMatch(/exclude:[\s\S]*?"\*\*\/\*\.spec\.ts"/);
    expect(yaml).not.toMatch(/exclude:[\s\S]*?"(apps|libs)\/\*\*"/);
  });

  it('TC-PLT01-016-S01 the same check by hand: no source file of apps, libs or config calls out except the client', () => {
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
        if (!/\.(ts|js|cjs|mjs)$/.test(rel) || /\.spec\.ts$/.test(rel) || ALLOWED_FILES.includes(rel)) continue;
        const text = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
        if (BANNED.some((re) => re.test(text))) found.push(rel);
      }
    }
    expect(found).toEqual([]);
  });

  it('keeps the header tags of the pseudo-code and the built status', () => {
    expect(raw).toMatch(/# @subtask ST-PLT01-016-IN-01/);
    expect(raw).toMatch(/# @status\s+built/);
    expect(raw).toMatch(/# @owasp A10 AC-SEC-PLT-60/);
  });
});
