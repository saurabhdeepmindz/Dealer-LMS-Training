/**
 * @file    accepted-findings.json.spec.ts
 * @module  Tests
 * @subtask ST-PLT01-015-IN-05
 * @story   US-PLT01-015
 * @tc      TC-PLT01-015-S02
 *
 * In plain words: reads scripts/security-gates/accepted-findings.json and checks that it is valid JSON of the shape the
 * dependency audit reads, that every accepted finding has a reason, a first-seen day and a review day, and that the
 * audit accepts the file as it is.
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const FILE = join(import.meta.dirname, '..', '..', 'scripts', 'security-gates', 'accepted-findings.json');
const raw = readFileSync(FILE, 'utf8');
const data = JSON.parse(raw) as { version: number; findings: Array<Record<string, string>>; [k: string]: unknown };
const { DependencyAudit } = createRequire(import.meta.url)(join(import.meta.dirname, '..', '..', 'scripts', 'security-gates', 'dependency-audit.cjs')) as {
  DependencyAudit: new () => { run(o: { audit: unknown; accepted: unknown; today: string }): unknown };
};

describe('accepted-findings.json (AcceptedFindings)', () => {
  /**
   * @tc TC-PLT01-015-S02
   * @ac AC-US-PLT01-015-02
   * @owasp A06 AC-SEC-PLT-34
   * Given a build, when the dependency audit runs, then findings without a fix are logged with a reason.
   */
  it('TC-PLT01-015-S02 is valid JSON with a version and a list of findings', () => {
    expect(data.version).toBe(1);
    expect(Array.isArray(data.findings)).toBe(true);
  });

  it('TC-PLT01-015-S02 gives every accepted finding a package, a severity, a reason and a first-seen and review day', () => {
    for (const f of data.findings) {
      expect(f.package, JSON.stringify(f)).toMatch(/^[@a-z0-9][\w./@-]*$/i);
      expect(['critical', 'high']).toContain(f.severity);
      expect(f.reason.trim().length).toBeGreaterThan(10);
      expect(f.firstSeen).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(f.reviewBy).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(f.reviewBy >= f.firstSeen).toBe(true);
    }
    expect(new Set(data.findings.map((f) => f.package)).size).toBe(data.findings.length);
  });

  it('TC-PLT01-015-S02 is read by the dependency audit without complaint, and an empty audit passes with it', () => {
    expect(new DependencyAudit().run({ audit: { vulnerabilities: {} }, accepted: data, today: '2026-12-27' })).toEqual({ blocking: [], logged: [], recorded: [] });
  });

  it('holds no secret, address or personal value', () => {
    expect(raw).not.toMatch(/:\/\/[^"\s]*:[^"\s]*@/);
    expect(raw).not.toMatch(/password|secret|token\s*"/i);
  });

  it('keeps the header tags of the pseudo-code and the built status (as keys, since JSON has no comments)', () => {
    expect(data._subtask).toBe('ST-PLT01-015-IN-05');
    expect(data._status).toBe('built');
    expect(data._lld_synced).toBe('v0.1');
  });
});
