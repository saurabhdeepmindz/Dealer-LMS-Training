/**
 * @file    check-environment.spec.ts
 * @module  Scripts
 * @story   US-PLT01-014
 * @subtask ST-PLT01-014-IN-05
 * @tc      TC-PLT01-014-S03, TC-PLT01-014-S04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: runs the environment checklist on temporary folders: a clean one passes; a committed .env file, a
 * real address with a password, a production switch in the repository, or a production settings file with debug on,
 * a default credential or a plain transport fails; the value is never printed. It also runs on this repository.
 */
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const SCRIPT = join(import.meta.dirname, 'check-environment.cjs');
type Finding = { file: string; line: number; rule: string };
const { EnvironmentChecklist } = createRequire(import.meta.url)(SCRIPT) as {
  EnvironmentChecklist: new () => { run(o: { root: string; productionSettings?: string }): Finding[] };
};
const check = new EnvironmentChecklist();

let dir: string;
let n = 0;
beforeAll(() => { dir = mkdtempSync(join(tmpdir(), 'envcheck-')); });
afterAll(() => rmSync(dir, { recursive: true, force: true }));
/** Makes a small project folder with the given files and returns its path. */
const project = (files: Record<string, string>): string => {
  const root = join(dir, `p${n++}`);
  for (const [name, text] of Object.entries(files)) {
    mkdirSync(dirname(join(root, name)), { recursive: true });
    writeFileSync(join(root, name), text);
  }
  return root;
};
/** Built at run time, so this file itself holds no address with a password. */
const REAL_URL = ['postgresql://svc:Hunter2-Real@', 'db.prod.acme-corp.com:5432/lms'].join('');
const rules = (f: Finding[]): string[] => f.map((x) => x.rule).sort();

const GOOD_PROD = [
  'APP_ENV=production', 'DATABASE_URL=postgresql://svc_lms:Zr7-vQ2m-long-random@db.prod.example.test:5432/lms',
  'CACHE_URL=rediss://cache.prod.example.test:6379', 'PUBLIC_BASE_URL=https://lms.prod.example.test',
  'DOCS_ENABLED=false', 'DEBUG_ENABLED=false', 'SEC_COOKIE_SECURE=true',
].join('\n');

describe('EnvironmentChecklist.run: the repository (AC-SEC-PLT-31)', () => {
  /**
   * @tc TC-PLT01-014-S04
   * @ac AC-US-PLT01-014-04
   * @owasp A05 AC-SEC-PLT-31
   * Given the repository, when it is searched, then no production value is stored.
   */
  it('TC-PLT01-014-S04 passes a folder with code, an example settings file and placeholder addresses', () => {
    const root = project({
      'config/settings.example.env': 'APP_ENV=local\nDATABASE_URL=postgresql://app@localhost:5432/lms\nCACHE_URL=redis://localhost:6379\n',
      'src/a.ts': "const u = 'postgresql://svc:long-random@db.example.test:5432/x'; const c = 'redis://u:p@cache:6379';\n",
      '.env.example': '# copy to .env\n',
    });
    expect(check.run({ root })).toEqual([]);
  });

  it('TC-PLT01-014-S04 fails when a real settings file is committed (.env, .env.production, production.env)', () => {
    for (const name of ['.env', '.env.production', 'config/production.env', '.env.local']) {
      const f = check.run({ root: project({ [name]: 'ANYTHING=1\n' }) });
      expect(rules(f), name).toContain('committed-env-file');
    }
  });

  it('TC-PLT01-014-S04 fails on an address with a password at a real host, naming file and line but not the value', () => {
    const root = project({ 'src/db.ts': `\nconst x = 1;\nconst u = '${REAL_URL}';\n` });
    const f = check.run({ root });
    expect(f).toEqual([{ file: 'src/db.ts', line: 3, rule: 'address-with-password' }]);
    expect(JSON.stringify(f)).not.toContain('Hunter2');
  });

  it('TC-PLT01-014-S04 fails when an example settings file sets production, or holds a secret value', () => {
    const f1 = check.run({ root: project({ 'config/settings.example.env': 'APP_ENV=production\n' }) });
    expect(rules(f1)).toEqual(['production-switch-in-repository']);
    const f2 = check.run({ root: project({ 'config/other.example.env': 'API_SECRET=abc123def456\nDB_PASSWORD=real-one\n' }) });
    expect(rules(f2)).toEqual(['secret-value-in-settings-file', 'secret-value-in-settings-file']);
  });

  it('TC-PLT01-014-S04 does not look inside node_modules, dist or .git', () => {
    const root = project({
      'node_modules/x/a.js': `u='${REAL_URL}'`, 'dist/a.js': `u='${REAL_URL}'`,
      '.git/config': `url=${REAL_URL}`,
    });
    expect(check.run({ root })).toEqual([]);
  });

  it('TC-PLT01-014-S04 passes on this repository (the source-code folder)', () => {
    expect(check.run({ root: join(import.meta.dirname, '..', '..', '..') })).toEqual([]);
  });
});

describe('EnvironmentChecklist.run: the production configuration (AC-SEC-PLT-29)', () => {
  const prod = (text: string): Finding[] => {
    const root = project({ 'prod.env': text, 'empty/x.txt': 'x' });
    return check.run({ root: join(root, 'empty'), productionSettings: join(root, 'prod.env') });
  };

  /**
   * @tc TC-PLT01-014-S03
   * @ac AC-US-PLT01-014-03
   * @owasp A05 AC-SEC-PLT-29
   * Given the production configuration, when it is inspected, then there are no default credentials and no debug or documentation endpoints.
   */
  it('TC-PLT01-014-S03 passes a correct production configuration', () => {
    expect(prod(GOOD_PROD)).toEqual([]);
  });

  it('TC-PLT01-014-S03 fails on documentation or debug switched on, and names the setting', () => {
    expect(prod(GOOD_PROD.replace('DOCS_ENABLED=false', 'DOCS_ENABLED=true'))).toEqual([{ file: 'prod.env', line: 5, rule: 'DOCS_ENABLED' }]);
    expect(prod(GOOD_PROD.replace('DEBUG_ENABLED=false', 'DEBUG_ENABLED=true'))).toEqual([{ file: 'prod.env', line: 6, rule: 'DEBUG_ENABLED' }]);
  });

  it.each(['postgres:postgres', 'admin:admin', 'svc:changeme', 'root:Zr7-vQ2m-long-random', 'svc:'])(
    'TC-PLT01-014-S03 fails on a default or empty database credential (%s) without printing it',
    (cred) => {
      const f = prod(GOOD_PROD.replace('svc_lms:Zr7-vQ2m-long-random', cred));
      expect(f).toEqual([{ file: 'prod.env', line: 2, rule: 'DATABASE_URL' }]);
      expect(JSON.stringify(f)).not.toContain('changeme');
    },
  );

  it('TC-PLT01-014-S03 fails on plain transport and an insecure cookie', () => {
    expect(rules(prod(GOOD_PROD.replace('rediss:', 'redis:')))).toEqual(['CACHE_URL']);
    expect(rules(prod(GOOD_PROD.replace('https://', 'http://')))).toEqual(['PUBLIC_BASE_URL']);
    expect(rules(prod(GOOD_PROD.replace('SEC_COOKIE_SECURE=true', 'SEC_COOKIE_SECURE=false')))).toEqual(['SEC_COOKIE_SECURE']);
  });

  it('TC-PLT01-014-S03 fails on a setting that is missing, and on a file that is not there', () => {
    expect(rules(prod(GOOD_PROD.replace('DEBUG_ENABLED=false\n', '')))).toEqual(['DEBUG_ENABLED']);
    expect(() => check.run({ root: dir, productionSettings: join(dir, 'nope.env') })).toThrow(/not found/);
  });

  it('uses the same default lists as StartupCheck (one owner: read from its source file)', () => {
    const f = prod(GOOD_PROD.replace('svc_lms:Zr7-vQ2m-long-random', 'administrator:Zr7-vQ2m-long-random'));
    expect(rules(f)).toEqual(['DATABASE_URL']);
  });
});

describe('check-environment command', () => {
  const cli = (...args: string[]) => spawnSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8' });

  it('exits 0 on a clean folder, 1 on findings, 2 on a bad call, and never prints a value', () => {
    expect(cli('--root', project({ 'a.ts': 'x\n' })).status).toBe(0);
    const bad = cli('--root', project({ 'src/db.ts': `const u = '${REAL_URL}';\n` }));
    expect(bad.status).toBe(1);
    expect(bad.stdout + bad.stderr).toContain('address-with-password');
    expect(bad.stdout + bad.stderr).not.toContain('Hunter2');
    expect(cli().status).toBe(2);
    expect(cli('--root', join(dir, 'does-not-exist')).status).toBe(2);
  });
});
