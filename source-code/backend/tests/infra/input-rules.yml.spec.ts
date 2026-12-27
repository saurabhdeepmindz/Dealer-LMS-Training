/**
 * @file    input-rules.yml.spec.ts
 * @module  Tests
 * @story   US-PLT01-002
 * @subtask ST-PLT01-002-IN-01
 * @tc      TC-PLT01-002-S02, TC-PLT01-002-S05
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the Semgrep rule file that refuses a built query, a shell call and input run as code is well formed, and the
 * code of the platform holds none of the three (the same scan made by hand, because Semgrep is not run in this sprint).
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { describe, expect, it } from 'vitest';

const BACKEND = join(import.meta.dirname, '..', '..');
const raw = readFileSync(join(BACKEND, '..', 'infra', 'semgrep', 'input-rules.yml'), 'utf8');
const yaml = raw.split('\n').filter((l) => !l.trim().startsWith('#')).join('\n');

function* walk(dir: string): Generator<string> {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) yield* walk(full);
    else yield full;
  }
}
const strip = (t: string): string => t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
function scan(dirs: string[], bad: RegExp, except: string[]): string[] {
  const found: string[] = [];
  for (const dir of dirs) {
    const root = join(BACKEND, dir);
    try {
      statSync(root);
    } catch {
      continue;
    }
    for (const file of walk(root)) {
      const rel = relative(BACKEND, file).split(sep).join('/');
      if (!/\.(ts|js|cjs|mjs)$/.test(rel) || /\.spec\.ts$/.test(rel) || except.includes(rel)) continue;
      if (bad.test(strip(readFileSync(file, 'utf8')))) found.push(rel);
    }
  }
  return found;
}
const DIRS = ['apps', 'libs', 'config', 'src', 'migrations'];

describe('input-rules.yml (SemgrepInputRules)', () => {
  it('has the three rules, each ERROR, with a message that says what to do and the OWASP tag', () => {
    const ids = [...yaml.matchAll(/-\s+id:\s+(\S+)/g)].map((m) => m[1]);
    expect(ids).toEqual(['input-query-built-from-value', 'input-shell-command', 'input-run-as-code-or-typed-object']);
    expect((yaml.match(/severity:\s+ERROR/g) ?? []).length).toBe(3);
    expect((yaml.match(/message:/g) ?? []).length).toBe(3);
    expect((yaml.match(/languages:\s*\[typescript, javascript\]/g) ?? []).length).toBe(3);
    expect((yaml.match(/owasp:\s*\n\s*-\s*A03:2021 /g) ?? []).length).toBe(3);
    expect(yaml).toMatch(/criterion:\s+AC-SEC-PLT-14/);
    expect(yaml).toMatch(/criterion:\s+AC-SEC-PLT-19/);
    expect(yaml).toMatch(/criterion:\s+AC-SEC-PLT-53/);
  });

  it('TC-PLT01-002-S02 the query rule refuses a value inside the query text and names the bound parameter', () => {
    expect(yaml).toContain('$DB.query(`...${$X}...`, ...)');
    expect(yaml).toContain('$DB.raw($A + $B, ...)');
    expect(yaml).toMatch(/Write the text with \$1, \$2 and pass the values as bound parameters/);
  });

  it('TC-PLT01-002-S05 the shell rule refuses exec, spawn and the shell option, and points to SafeCommand', () => {
    for (const p of ['exec(...)', 'execSync(...)', 'spawn(...)', 'spawnSync(...)', 'shell: true']) expect(yaml).toContain(p);
    expect(yaml).toContain('SafeCommand');
    expect(yaml).toMatch(/exclude:[\s\S]*?"libs\/common\/src\/services\/safe-command\.service\.ts"/);
  });

  it('the run-as-code rule refuses eval, new Function, vm and loaders that build a named type', () => {
    for (const p of ['eval(...)', 'new Function(...)', 'vm.runInNewContext(...)', 'yaml.load(...)', 'unserialize(...)']) expect(yaml).toContain(p);
  });

  it('excludes only tests, tools and the files that hold the one allowed use; never apps or libs as a whole', () => {
    expect(yaml).toMatch(/exclude:[\s\S]*?"\*\*\/\*\.spec\.ts"/);
    expect(yaml).not.toMatch(/exclude:[\s\S]*?"(apps|libs)\/\*\*"/);
  });

  it('TC-PLT01-002-S02 the same check by hand: no query text is built from a value (only constants in capitals and the checked table names of the tenant policy builder)', () => {
    const built = /\.(query|raw)\(\s*(`[^`]*\$\{(?![A-Z][A-Z0-9_]*\})[^`]*`|[^,)]*['"`]\s*\+)/;
    expect(scan(DIRS, built, ['libs/database/src/utils/tenant-policy.util.ts'])).toEqual([]);
  });

  it('TC-PLT01-002-S05 the same check by hand: no shell call outside SafeCommand', () => {
    const shell = /(^|[^.\w])(exec|execSync|spawn|spawnSync)\s*\(|child_process['"]\)?\.(exec|spawn)|shell\s*:\s*true/;
    expect(scan(DIRS, shell, ['libs/common/src/services/safe-command.service.ts'])).toEqual([]);
  });

  it('the same check by hand: no input run as code or turned into a named type', () => {
    const code = /(^|[^.\w])(eval|unserialize)\s*\(|new Function\s*\(|\bvm\.(runIn\w+|Script)|\byaml\.load\s*\(|\.deserialize\s*\(/;
    // The Redis adapter declares the Redis client's own `eval` method in an interface; it is a method of the client, not a bare call.
    expect(scan(DIRS, code, ['libs/infrastructure/src/adapters/redis-cache.adapter.ts'])).toEqual([]);
  });
});
