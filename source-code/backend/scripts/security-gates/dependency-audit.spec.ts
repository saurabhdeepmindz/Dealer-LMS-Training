/**
 * @file    dependency-audit.spec.ts
 * @module  Scripts
 * @story   US-PLT01-015
 * @subtask ST-PLT01-015-IN-04
 * @tc      TC-PLT01-015-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: runs the dependency audit check on audit results written by hand (the format of npm audit --json):
 * a critical or high finding that has a fix stops the build; one without a fix is logged with a reason and does not;
 * an accepted finding whose review date has passed stops the build again.
 */
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const SCRIPT = join(import.meta.dirname, 'dependency-audit.cjs');
type Result = {
  blocking: Array<{ package: string; severity: string; rule: string }>;
  logged: Array<{ package: string; severity: string; reason: string }>;
  recorded: Array<{ package: string }>;
};
const { DependencyAudit } = createRequire(import.meta.url)(SCRIPT) as {
  DependencyAudit: new () => { run(o: { audit: unknown; accepted: unknown; today: string }): Result };
};

const vuln = (name: string, severity: string, fixAvailable: unknown, extra: object = {}) => ({
  [name]: { name, severity, isDirect: true, via: [{ source: 1, name, title: 'A problem', url: `https://advisory.example.test/${name}`, severity }], fixAvailable, ...extra },
});
const audit = (...v: object[]) => ({ auditReportVersion: 2, vulnerabilities: Object.assign({}, ...v) });
const NONE = { version: 1, findings: [] };
const TODAY = '2026-12-27';
const run = (a: unknown, accepted: unknown = NONE): Result => new DependencyAudit().run({ audit: a, accepted, today: TODAY });

let dir: string;
beforeAll(() => { dir = mkdtempSync(join(tmpdir(), 'depaudit-')); });
afterAll(() => rmSync(dir, { recursive: true, force: true }));

describe('DependencyAudit.run', () => {
  /**
   * @tc TC-PLT01-015-S02
   * @ac AC-US-PLT01-015-02
   * @owasp A06 AC-SEC-PLT-34
   * Given a build, when the dependency audit runs, then known critical and high findings that have a fix stop the
   * build; findings without a fix are logged with a reason.
   */
  it('TC-PLT01-015-S02 passes an audit with no finding', () => {
    const r = run({ auditReportVersion: 2, vulnerabilities: {} });
    expect(r).toEqual({ blocking: [], logged: [], recorded: [] });
  });

  it.each([
    ['critical', true],
    ['high', true],
    ['critical', { name: 'x', version: '2.0.0', isSemVerMajor: true }],
    ['high', { name: 'x', version: '1.2.4', isSemVerMajor: false }],
  ])('TC-PLT01-015-S02 stops the build on a %s finding that has a fix (%j)', (severity, fix) => {
    const r = run(audit(vuln('lodash-x', severity, fix)));
    expect(r.blocking).toEqual([{ package: 'lodash-x', severity, rule: 'fix-available', advisory: 'https://advisory.example.test/lodash-x' }]);
  });

  it('TC-PLT01-015-S02 does not stop the build on a moderate or low finding, with or without a fix', () => {
    const r = run(audit(vuln('a', 'moderate', true), vuln('b', 'low', false)));
    expect(r.blocking).toEqual([]);
    expect(r.logged).toEqual([]);
  });

  it('TC-PLT01-015-S02 logs a critical or high finding that has no fix, with a reason, and does not stop the build', () => {
    const r = run(audit(vuln('nofix', 'high', false)));
    expect(r.blocking).toEqual([]);
    expect(r.logged).toEqual([{ package: 'nofix', severity: 'high', reason: 'No fix is available yet.', accepted: false }]);
    expect(r.recorded).toEqual([{ package: 'nofix', severity: 'high', advisory: 'https://advisory.example.test/nofix', reason: 'No fix is available yet.', firstSeen: TODAY, reviewBy: '2027-01-26' }]);
  });

  it('TC-PLT01-015-S02 uses the reason of an accepted finding and records nothing new for it', () => {
    const accepted = { version: 1, findings: [{ package: 'nofix', severity: 'high', reason: 'Only used in tests; replaced in the next sprint.', firstSeen: '2026-12-01', reviewBy: '2027-01-15' }] };
    const r = run(audit(vuln('nofix', 'high', false)), accepted);
    expect(r.logged).toEqual([{ package: 'nofix', severity: 'high', reason: 'Only used in tests; replaced in the next sprint.', accepted: true }]);
    expect(r.recorded).toEqual([]);
    expect(r.blocking).toEqual([]);
  });

  it('TC-PLT01-015-S02 stops the build again when the review date of an accepted finding has passed', () => {
    const accepted = { version: 1, findings: [{ package: 'nofix', severity: 'high', reason: 'Accepted.', firstSeen: '2026-10-01', reviewBy: '2026-12-26' }] };
    expect(run(audit(vuln('nofix', 'high', false)), accepted).blocking).toEqual([{ package: 'nofix', severity: 'high', rule: 'review-expired', advisory: 'https://advisory.example.test/nofix' }]);
    expect(run(audit(vuln('nofix', 'high', false)), { ...accepted, findings: [{ ...accepted.findings[0], reviewBy: TODAY }] }).blocking).toEqual([]);
  });

  it('TC-PLT01-015-S02 a fix that appears later stops the build even for an accepted finding', () => {
    const accepted = { version: 1, findings: [{ package: 'now-fixed', severity: 'high', reason: 'Accepted.', firstSeen: '2026-12-01', reviewBy: '2027-01-15' }] };
    expect(run(audit(vuln('now-fixed', 'high', true)), accepted).blocking.map((b) => b.rule)).toEqual(['fix-available']);
  });

  it('TC-PLT01-015-S02 refuses an audit result that is not the expected shape (the build must not pass on nothing)', () => {
    for (const bad of [null, {}, { vulnerabilities: 'x' }, { error: { code: 'ENOAUDIT' } }, 'text', []]) {
      expect(() => run(bad)).toThrow(/audit result/);
    }
  });

  it('refuses an accepted-findings file that is not the expected shape or an entry without a reason or a date', () => {
    for (const bad of [null, { findings: 'x' }, { version: 1, findings: [{ package: 'a' }] }, { version: 1, findings: [{ package: 'a', severity: 'high', reason: '', reviewBy: '2027-01-01' }] }, { version: 1, findings: [{ package: 'a', severity: 'high', reason: 'ok', reviewBy: 'soon' }] }]) {
      expect(() => run(audit(), bad)).toThrow(/accepted findings/);
    }
  });
});

describe('dependency-audit command', () => {
  const cli = (args: string[]) => spawnSync(process.execPath, [SCRIPT, ...args], { encoding: 'utf8' });
  const file = (name: string, data: unknown): string => { const f = join(dir, name); writeFileSync(f, typeof data === 'string' ? data : JSON.stringify(data)); return f; };

  it('exits 0 on a clean audit, 1 when a finding with a fix is found, 2 when the audit cannot be read', () => {
    const accepted = file('acc0.json', NONE);
    expect(cli(['--audit-file', file('a0.json', audit()), '--accepted', accepted, '--today', TODAY]).status).toBe(0);
    const bad = cli(['--audit-file', file('a1.json', audit(vuln('lodash-x', 'high', true))), '--accepted', accepted, '--today', TODAY]);
    expect(bad.status).toBe(1);
    expect(bad.stdout).toContain('lodash-x high fix-available');
    expect(cli(['--audit-file', file('a2.json', 'not json'), '--accepted', accepted]).status).toBe(2);
    expect(cli(['--audit-file', join(dir, 'missing.json'), '--accepted', accepted]).status).toBe(2);
    expect(cli(['--audit-file', file('a0.json', audit())]).status).toBe(2);
  });

  it('--record writes the new no-fix findings, with their reason, into the accepted file', () => {
    const accepted = file('acc1.json', NONE);
    const r = cli(['--audit-file', file('a3.json', audit(vuln('nofix', 'critical', false))), '--accepted', accepted, '--today', TODAY, '--record']);
    expect(r.status).toBe(0);
    const saved = JSON.parse(readFileSync(accepted, 'utf8'));
    expect(saved.findings).toEqual([{ package: 'nofix', severity: 'critical', advisory: 'https://advisory.example.test/nofix', reason: 'No fix is available yet.', firstSeen: TODAY, reviewBy: '2027-01-26' }]);
    const again = cli(['--audit-file', file('a3.json', audit(vuln('nofix', 'critical', false))), '--accepted', accepted, '--today', TODAY, '--record']);
    expect(JSON.parse(readFileSync(accepted, 'utf8')).findings).toHaveLength(1);
    expect(again.status).toBe(0);
  });
});
