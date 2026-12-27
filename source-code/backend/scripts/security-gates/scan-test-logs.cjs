/**
 * @file    scan-test-logs.cjs
 * @module  Scripts
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/scan-test-logs.cjs
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-011-IN-01
 * @story   US-PLT01-011
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * LogScan: run. Nothing sensitive in answers and logs, no failure detail. In plain words: Helps the platform keep this promise: Given the logs of a test run, when they are scanned, then no secret or unmasked sensitive value is present.
 */

const { existsSync, readFileSync, readdirSync, statSync } = require('node:fs');
const { join } = require('node:path');

const SENSITIVE_SOURCE = join(__dirname, '..', '..', 'libs', 'common', 'src', 'constants', 'sensitive-fields.constant.ts');
const PAIR = /(["']?)([A-Za-z][A-Za-z0-9_-]*)\1\s*[:=]\s*["']?(Bearer\s+)?([^\s,;"'}&]+)/g;
const URL_PASSWORD = /:\/\/[^/\s:@]+:([^/\s@]+)@/;
const BEARER = /Bearer\s+([A-Za-z0-9._~+/=-]{6,})/;
const JWT = /eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]*/;
const PRIVATE_KEY = /-----BEGIN [A-Z ]*PRIVATE KEY-----/;
const CLOUD_KEY = /\b(AKIA|ASIA)[0-9A-Z]{16}\b/;
const MASKED = /^(\*+\d{0,4}|\[?redacted\]?|<redacted>|null|undefined|none|true|false)$/i;
const LOG_FILE = /\.(log|txt)$/i;
/** A vitest result line (a mark, then the test name): a test title is source code, not a logged value. */
const RESULT_LINE = /^\s*[\u2713\u00d7\u2193\u276f]\s/;

/** The names of SensitiveFieldList: one owner, read from its source file so the list is never copied. */
function sensitiveNames() {
  const text = readFileSync(SENSITIVE_SOURCE, 'utf8');
  return new Set([...text.matchAll(/^\s*'([a-z]+)',?\s*$/gm)].map((m) => m[1]));
}

/**
 * LogScan: run. Nothing sensitive in answers and logs, no failure detail.
 * In plain words: Reads the log files of a test run and reports every line that holds a secret or an unmasked
 * sensitive value (file, line and rule only; the value itself is never printed). Exit code 0 clean, 1 findings, 2 bad call.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-011 | workflow none | frd FR-009.1, FR-009.3 | contract none | subtask ST-PLT01-011-IN-01
 * @story    US-PLT01-011
 * @subtask  ST-PLT01-011-IN-01
 * @contract none
 * @ac       AC-US-PLT01-011-04
 * @owasp A09 AC-SEC-PLT-56
 * @dependencies SensitiveFieldList (read from its source file)
 */
class LogScan {
  constructor() {
    this.names = sensitiveNames();
  }

  /**
   * LogScan.run: scans files and folders.
   * In plain words: returns the list of findings { file, line, rule } of the given files and folders (.log and .txt files).
   *
   * @story    US-PLT01-011
   * @subtask  ST-PLT01-011-IN-01
   * @contract none
   * @ac       AC-US-PLT01-011-04
   */
  run(paths) {
    const findings = [];
    for (const file of this.files(paths)) {
      readFileSync(file, 'utf8').split(/\r?\n/).forEach((text, i) => {
        const rule = this.ruleOf(text);
        if (rule) findings.push({ file, line: i + 1, rule });
      });
    }
    return findings;
  }

  files(paths) {
    const out = [];
    for (const p of paths) {
      if (!existsSync(p)) throw new Error(`path not found: ${p}`);
      if (!statSync(p).isDirectory()) { out.push(p); continue; }
      for (const n of readdirSync(p).sort()) {
        const full = join(p, n);
        if (statSync(full).isDirectory()) out.push(...this.files([full]));
        else if (LOG_FILE.test(n)) out.push(full);
      }
    }
    return out;
  }

  ruleOf(text) {
    if (RESULT_LINE.test(text)) return null;
    if (PRIVATE_KEY.test(text)) return 'private-key';
    if (CLOUD_KEY.test(text)) return 'cloud-access-key';
    const url = URL_PASSWORD.exec(text);
    if (url && !MASKED.test(url[1])) return 'url-password';
    if (JWT.test(text)) return 'jwt';
    const bearer = BEARER.exec(text);
    if (bearer && !MASKED.test(bearer[1])) return 'bearer-token';
    for (const m of text.matchAll(PAIR)) {
      if (this.names.has(m[2].toLowerCase().replace(/[_-]/g, '')) && !MASKED.test(m[4]) && !m[3]) return 'sensitive-value';
    }
    return null;
  }
}

function main(argv) {
  if (argv.length === 0) {
    console.error('usage: node scan-test-logs.cjs <log file or folder>...');
    return 2;
  }
  let findings;
  try {
    findings = new LogScan().run(argv);
  } catch (e) {
    console.error(e.message);
    return 2;
  }
  for (const f of findings) console.error(`${f.file}:${f.line} ${f.rule}`);
  console.log(findings.length === 0 ? 'log scan: no secret or unmasked sensitive value found' : `log scan: ${findings.length} finding(s)`);
  return findings.length === 0 ? 0 : 1;
}

if (require.main === module) process.exitCode = main(process.argv.slice(2));

module.exports = { LogScan };
