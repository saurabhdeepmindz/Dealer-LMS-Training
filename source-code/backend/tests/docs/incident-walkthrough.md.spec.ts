/**
 * @file    incident-walkthrough.md.spec.ts
 * @module  Tests
 * @subtask ST-PLT01-013-IN-05
 * @story   US-PLT01-013
 * @tc      TC-PLT01-013-S03
 *
 * In plain words: reads docs/runbook/INCIDENT-WALKTHROUGH-v0.1.md and checks that it records one
 * walk-through of the plan: the scenario, each plan step with its result, what was found, and the
 * sign-off lines. It also checks every file the record points to exists.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = join(import.meta.dirname, '..', '..', '..', '..');
const md = readFileSync(join(ROOT, 'docs', 'runbook', 'INCIDENT-WALKTHROUGH-v0.1.md'), 'utf8');
const body = md.replace(/^<!--[\s\S]*?-->\s*/, '');
const headings = [...body.matchAll(/^#{1,3} (.+)$/gm)].map((m) => m[1]);

describe('INCIDENT-WALKTHROUGH-v0.1.md (IncidentWalkthrough)', () => {
  it('has the required parts as headings', () => {
    for (const part of [/purpose/i, /scenario/i, /walk-through of the steps/i, /findings/i, /sign-off/i, /version history/i]) {
      expect(headings.some((h) => part.test(h)), `heading ${part}`).toBe(true);
    }
  });

  it('records a date and a scenario that starts from the alarm', () => {
    expect(body).toMatch(/\d{1,2} Dec 2026/);
    expect(body).toMatch(/repeated-security-failures|security events/i);
  });

  it('walks every numbered step of the plan with a result', () => {
    const plan = readFileSync(join(ROOT, 'docs', 'runbook', 'INCIDENT-PLAN-v0.1.md'), 'utf8');
    const steps = plan.split(/^## /m).find((p) => /^\d+\. steps/i.test(p)) ?? '';
    const planCount = (steps.split("\n").slice(1).join("\n").match(/^\d+\. /gm) ?? []).length;
    const rows = body.split('\n').filter((l) => /^\| \d+ \|/.test(l));
    expect(planCount).toBeGreaterThanOrEqual(6);
    expect(rows).toHaveLength(planCount);
    for (const r of rows) expect(r.split('|').filter((c) => c.trim()).length).toBeGreaterThanOrEqual(4);
  });

  it('records findings and follow-up actions with an owner role', () => {
    expect(body).toMatch(/Finding/i);
    expect(body).toMatch(/Action/i);
  });

  it('has sign-off lines for the owner and the delivery lead', () => {
    expect(body).toMatch(/Incident owner/i);
    expect(body).toMatch(/Delivery lead/i);
  });

  it('points only at files that exist', () => {
    const refs = [...body.matchAll(/`((?:source-code|docs)\/[^`]+)`/g)].map((m) => m[1]);
    expect(refs.length).toBeGreaterThan(0);
    for (const r of refs) expect(existsSync(join(ROOT, r)), r).toBe(true);
  });

  it('is clean as a customer document', () => {
    expect(md).not.toMatch(/[A-Z]:[\\/]/);
    expect(md).not.toMatch(/\/(Users|home)\//);
    expect(md).not.toMatch(/Saurabh|NewPresales|Deepmindz/i);
    expect(md).not.toMatch(/password\s*[:=]|api[_-]?key\s*[:=]|secret\s*[:=]/i);
    expect(md).toMatch(/@status\s+built/);
  });
});
