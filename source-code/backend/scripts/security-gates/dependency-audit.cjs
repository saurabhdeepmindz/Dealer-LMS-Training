/**
 * @file    dependency-audit.cjs
 * @module  Scripts
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/dependency-audit.cjs
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-015-IN-04
 * @story   US-PLT01-015
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * DependencyAudit: run. Pipeline gates. In plain words: Helps the platform keep this promise: Given a build, when the dependency audit runs, then known critical and high findings that have a fix stop the build; findings without a fix are logged with a reason.
 */

const { execFileSync } = require('node:child_process');
const { readFileSync, writeFileSync } = require('node:fs');

const BLOCKED_SEVERITIES = new Set(['critical', 'high']);
const NO_FIX_REASON = 'No fix is available yet.';
const REVIEW_DAYS = 30;
const DAY = /^\d{4}-\d{2}-\d{2}$/;

/** The first advisory address of a finding (public advisory data), or an empty text. */
function advisoryOf(vuln) {
  const via = Array.isArray(vuln.via) ? vuln.via.find((v) => v && typeof v === 'object' && typeof v.url === 'string') : undefined;
  return via ? via.url : '';
}

function addDays(day, days) {
  const d = new Date(`${day}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function checkAudit(audit) {
  if (!audit || typeof audit !== 'object' || Array.isArray(audit) || typeof audit.vulnerabilities !== 'object' || audit.vulnerabilities === null || Array.isArray(audit.vulnerabilities)) {
    throw new Error('not an audit result (no "vulnerabilities" object): the build must not pass on an unreadable audit');
  }
}

function checkAccepted(accepted) {
  const bad = (m) => new Error(`bad accepted findings file: ${m}`);
  if (!accepted || typeof accepted !== 'object' || !Array.isArray(accepted.findings)) throw bad('no "findings" list');
  for (const f of accepted.findings) {
    if (!f || typeof f.package !== 'string' || typeof f.severity !== 'string') throw bad('an entry has no package or severity');
    if (typeof f.reason !== 'string' || f.reason.trim() === '') throw bad(`the entry for ${f.package} has no reason`);
    if (typeof f.reviewBy !== 'string' || !DAY.test(f.reviewBy)) throw bad(`the entry for ${f.package} has no review date (YYYY-MM-DD)`);
  }
}

/**
 * DependencyAudit: run. Pipeline gates.
 * In plain words: Helps the platform keep this promise: Given a build, when the dependency audit runs, then known
 * critical and high findings that have a fix stop the build; findings without a fix are logged with a reason.
 * An accepted finding (accepted-findings.json) keeps its reason until its review date; after that it stops the build
 * again, and so does a fix that appears. An audit result that cannot be read stops the build (exit 2).
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-015 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-015-IN-04
 * @story    US-PLT01-015
 * @subtask  ST-PLT01-015-IN-04
 * @contract none
 * @ac       AC-US-PLT01-015-02
 * @dependencies AcceptedFindings (accepted-findings.json)
 */
class DependencyAudit {
  /**
   * DependencyAudit.run: judges an audit result (the format of `npm audit --json`) against the accepted findings.
   * In plain words: returns {blocking, logged, recorded}; a build passes when `blocking` is empty.
   *
   * @story    US-PLT01-015
   * @subtask  ST-PLT01-015-IN-04
   * @contract none
   * @ac       AC-US-PLT01-015-02
   */
  run({ audit, accepted, today }) {
    checkAudit(audit);
    checkAccepted(accepted);
    const result = { blocking: [], logged: [], recorded: [] };
    for (const vuln of Object.values(audit.vulnerabilities)) {
      if (!vuln || !BLOCKED_SEVERITIES.has(vuln.severity)) continue;
      const entry = { package: vuln.name, severity: vuln.severity };
      const advisory = advisoryOf(vuln);
      if (vuln.fixAvailable !== false) {
        result.blocking.push({ ...entry, rule: 'fix-available', advisory });
        continue;
      }
      this.noFix(entry, advisory, accepted, today, result);
    }
    return result;
  }

  noFix(entry, advisory, accepted, today, result) {
    const known = accepted.findings.find((f) => f.package === entry.package);
    if (known && known.reviewBy < today) {
      result.blocking.push({ ...entry, rule: 'review-expired', advisory });
    } else if (known) {
      result.logged.push({ ...entry, reason: known.reason, accepted: true });
    } else {
      result.logged.push({ ...entry, reason: NO_FIX_REASON, accepted: false });
      result.recorded.push({ ...entry, advisory, reason: NO_FIX_REASON, firstSeen: today, reviewBy: addDays(today, REVIEW_DAYS) });
    }
  }
}

function readJson(file, what) {
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch {
    throw new Error(`cannot read ${what}: ${file}`);
  }
}

/** Runs `npm audit` for the production dependencies; npm exits non-zero when it finds something, the text is still valid. */
function npmAudit() {
  try {
    return JSON.parse(execFileSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['audit', '--json', '--omit=dev'], { encoding: 'utf8', shell: process.platform === 'win32', stdio: ['ignore', 'pipe', 'ignore'] }));
  } catch (e) {
    if (e.stdout) return JSON.parse(e.stdout);
    throw new Error('cannot run npm audit');
  }
}

function main(argv) {
  const get = (flag) => (argv.includes(flag) ? argv[argv.indexOf(flag) + 1] : undefined);
  const acceptedFile = get('--accepted');
  if (!acceptedFile) {
    console.error('usage: dependency-audit.cjs --accepted <accepted-findings.json> [--audit-file <npm audit --json file>] [--today YYYY-MM-DD] [--record]');
    return 2;
  }
  try {
    const audit = get('--audit-file') ? readJson(get('--audit-file'), 'the audit result') : npmAudit();
    const accepted = readJson(acceptedFile, 'the accepted findings');
    const today = get('--today') ?? new Date().toISOString().slice(0, 10);
    const result = new DependencyAudit().run({ audit, accepted, today });
    for (const b of result.blocking) console.log(`${b.package} ${b.severity} ${b.rule} ${b.advisory}`.trim());
    for (const l of result.logged) console.log(`${l.package} ${l.severity} logged: ${l.reason}`);
    if (argv.includes('--record') && result.recorded.length > 0) {
      writeFileSync(acceptedFile, `${JSON.stringify({ ...accepted, findings: [...accepted.findings, ...result.recorded] }, null, 2)}\n`);
    }
    console.log(result.blocking.length === 0 ? 'Dependency audit: PASS' : `Dependency audit: FAIL (${result.blocking.length} finding(s))`);
    return result.blocking.length === 0 ? 0 : 1;
  } catch (e) {
    console.error(String(e.message));
    return 2;
  }
}

module.exports = { DependencyAudit };
if (require.main === module) process.exit(main(process.argv.slice(2)));
