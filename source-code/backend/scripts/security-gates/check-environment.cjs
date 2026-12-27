/**
 * @file    check-environment.cjs
 * @module  Scripts
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/check-environment.cjs
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-014-IN-05
 * @story   US-PLT01-014
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * EnvironmentChecklist: run. Secure settings, transport, encryption, least rights. In plain words: Helps the platform keep this promise: Given the production configuration, when it is inspected, then there are no default credentials and no debug or documentation endpoints.
 */

const { existsSync, readFileSync, readdirSync, statSync } = require('node:fs');
const { basename, join, relative, sep } = require('node:path');

const DEFAULTS_SOURCE = join(__dirname, '..', '..', 'libs', 'core', 'src', 'services', 'startup-check.service.ts');
const SKIP_DIRS = new Set(['node_modules', 'dist', '.git', 'coverage', 'test-results', 'storage', '.next', 'storybook-static']);
const MAX_BYTES = 1024 * 1024;
const ADDRESS = /[a-z][a-z0-9+.-]*:\/\/([^\/\s:@'"`]+):([^\/\s@'"`]+)@([^\/\s:'"`?#]+)/gi;
const SECRET_NAME = /^[A-Z0-9_]*(SECRET|PASSWORD|TOKEN|PRIVATE_KEY|API_KEY)$/;
const PLACEHOLDER_VALUE = /^(|<.*>|(example|placeholder|changeme|change_me|your[-_]).*)$/i;
const PLACEHOLDER_HOST = /^(localhost|127\.0\.0\.1|\[?::1\]?|[^.]+|.*\.example\.(test|com)|.*\.invalid)$/i;

/** The deny lists of StartupCheck: one owner, read from its source file so the two never differ. */
function defaultLists() {
  const text = readFileSync(DEFAULTS_SOURCE, 'utf8');
  const list = (name) => {
    const m = text.match(new RegExp(`const ${name} = \\[([^\\]]*)\\]`));
    return new Set(m ? [...m[1].matchAll(/'([^']*)'/g)].map((x) => x[1]) : []);
  };
  return { passwords: list('DEFAULT_PASSWORDS'), users: list('DEFAULT_USERS') };
}

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) yield* walk(full);
    else yield full;
  }
}

const isSettingsFile = (name) => /^\.env(\..+)?$/.test(name) || /\.env$/.test(name);
const isExample = (name) => /example/i.test(name);

/**
 * EnvironmentChecklist: run. Secure settings, transport, encryption, least rights.
 * In plain words: Helps the platform keep this promise: Given the production configuration, when it is inspected,
 * then there are no default credentials and no debug or documentation endpoints; and given the repository, when it is
 * searched, then no production value is stored. Reports file, line and rule only; a value is never printed.
 * Exit code 0 clean, 1 findings, 2 bad call.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-014 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-014-IN-05
 * @story    US-PLT01-014
 * @subtask  ST-PLT01-014-IN-05
 * @contract none
 * @ac       AC-US-PLT01-014-03
 * @ac       AC-US-PLT01-014-04
 * @dependencies StartupCheck (default lists, read from its source file)
 */
class EnvironmentChecklist {
  /**
   * EnvironmentChecklist.run: scans the repository folder and, when given, inspects a production settings file.
   * In plain words: returns the findings as {file, line, rule}; an empty list means clean.
   *
   * @story    US-PLT01-014
   * @subtask  ST-PLT01-014-IN-05
   * @contract none
   * @ac       AC-US-PLT01-014-03
   * @ac       AC-US-PLT01-014-04
   */
  run({ root, productionSettings }) {
    const findings = [];
    if (root) this.scanRepository(root, findings);
    if (productionSettings) this.inspectProduction(productionSettings, findings);
    return findings;
  }

  scanRepository(root, findings) {
    for (const file of walk(root)) {
      const rel = relative(root, file).split(sep).join('/');
      const name = basename(file);
      if (isSettingsFile(name) && !isExample(name)) findings.push({ file: rel, line: 0, rule: 'committed-env-file' });
      if (statSync(file).size > MAX_BYTES) continue;
      const text = readFileSync(file, 'utf8');
      if (text.includes('\u0000')) continue;
      text.split(/\r?\n/).forEach((line, i) => this.scanLine(rel, name, line, i + 1, findings));
    }
  }

  scanLine(rel, name, line, no, findings) {
    for (const m of line.matchAll(ADDRESS)) {
      if (!PLACEHOLDER_HOST.test(m[3])) findings.push({ file: rel, line: no, rule: 'address-with-password' });
    }
    if (!isSettingsFile(name)) return;
    const pair = line.match(/^\s*([A-Z0-9_]+)=(.*)$/);
    if (!pair) return;
    if (pair[1] === 'APP_ENV' && pair[2].trim() === 'production') findings.push({ file: rel, line: no, rule: 'production-switch-in-repository' });
    if (SECRET_NAME.test(pair[1]) && !PLACEHOLDER_VALUE.test(pair[2].trim())) findings.push({ file: rel, line: no, rule: 'secret-value-in-settings-file' });
  }

  inspectProduction(file, findings) {
    if (!existsSync(file)) throw new Error(`production settings file not found: ${file}`);
    const lines = readFileSync(file, 'utf8').split(/\r?\n/);
    const found = new Map();
    lines.forEach((l, i) => {
      const m = l.match(/^\s*([A-Z0-9_]+)=(.*)$/);
      if (m) found.set(m[1], { value: m[2].trim(), line: i + 1 });
    });
    const lists = defaultLists();
    const need = [
      ['DOCS_ENABLED', (v) => v === 'false'],
      ['DEBUG_ENABLED', (v) => v === 'false'],
      ['DATABASE_URL', (v) => !EnvironmentChecklist.hasDefaultCredential(v, lists)],
      ['CACHE_URL', (v) => v.startsWith('rediss:')],
      ['PUBLIC_BASE_URL', (v) => v.startsWith('https:')],
      ['SEC_COOKIE_SECURE', (v) => v === 'true'],
    ];
    for (const [name, ok] of need) {
      const hit = found.get(name);
      if (!hit || !ok(hit.value)) findings.push({ file: basename(file), line: hit ? hit.line : 0, rule: name });
    }
  }

  static hasDefaultCredential(address, lists) {
    try {
      const url = new URL(address);
      const user = decodeURIComponent(url.username).toLowerCase();
      const password = decodeURIComponent(url.password).toLowerCase();
      return password === '' || lists.passwords.has(password) || lists.users.has(user);
    } catch {
      return true;
    }
  }
}

function main(argv) {
  const get = (flag) => (argv.includes(flag) ? argv[argv.indexOf(flag) + 1] : undefined);
  const root = get('--root');
  const productionSettings = get('--production-settings');
  if (!root && !productionSettings) {
    console.error('usage: check-environment.cjs --root <folder> [--production-settings <file>]');
    return 2;
  }
  if (root && !existsSync(root)) {
    console.error(`folder not found: ${root}`);
    return 2;
  }
  try {
    const findings = new EnvironmentChecklist().run({ root, productionSettings });
    for (const f of findings) console.log(`${f.file}:${f.line} ${f.rule}`);
    console.log(findings.length === 0 ? 'Environment check: PASS' : `Environment check: FAIL (${findings.length} finding(s))`);
    return findings.length === 0 ? 0 : 1;
  } catch (e) {
    console.error(String(e.message));
    return 2;
  }
}

module.exports = { EnvironmentChecklist };
if (require.main === module) process.exit(main(process.argv.slice(2)));
