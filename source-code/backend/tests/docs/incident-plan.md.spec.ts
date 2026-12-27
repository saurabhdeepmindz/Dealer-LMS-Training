/**
 * @file    incident-plan.md.spec.ts
 * @module  Tests
 * @subtask ST-PLT01-013-IN-04
 * @story   US-PLT01-013
 * @tc      TC-PLT01-013-S03
 *
 * In plain words: reads docs/runbook/INCIDENT-PLAN-v0.1.md and checks that it names the owner, the
 * steps, the contacts and the evidence to keep, points to the walk-through record, and is clean
 * as a customer document (no local path, no other client name, no secret).
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const md = readFileSync(join(import.meta.dirname, '..', '..', '..', '..', 'docs', 'runbook', 'INCIDENT-PLAN-v0.1.md'), 'utf8');
const body = md.replace(/^<!--[\s\S]*?-->\s*/, '');
const headings = [...body.matchAll(/^#{1,3} (.+)$/gm)].map((m) => m[1]);
const section = (name: RegExp): string => {
  const parts = body.split(/^## /m).slice(1);
  return parts.find((p) => name.test(p.split('\n', 1)[0])) ?? '';
};

describe('INCIDENT-PLAN-v0.1.md (IncidentPlan)', () => {
  it('has the required parts as headings', () => {
    for (const part of [/purpose/i, /owner/i, /detect/i, /steps/i, /contacts/i, /evidence/i, /walk-through/i, /version history/i]) {
      expect(headings.some((h) => part.test(h)), `heading ${part}`).toBe(true);
    }
  });

  it('names the owner role and a deputy', () => {
    const s = section(/owner/i);
    expect(s).toMatch(/Incident owner/i);
    expect(s).toMatch(/deputy/i);
  });

  it('lists numbered steps from detection to the closing review', () => {
    const s = section(/steps/i);
    const numbered = s.match(/^\d+\. /gm) ?? [];
    expect(numbered.length).toBeGreaterThanOrEqual(6);
    for (const word of [/confirm/i, /contain/i, /preserve|evidence/i, /notify/i, /recover/i, /review/i]) expect(s).toMatch(word);
  });

  it('lists contacts by role with the alert channel and marks unconfirmed ones as open', () => {
    const s = section(/contacts/i);
    expect(s).toMatch(/alert/i);
    expect(s).toMatch(/TBD-PLT01-03/);
    expect(s).not.toMatch(/\b\d{10}\b/);
  });

  it('names the evidence to keep and that it is not edited', () => {
    const s = section(/evidence/i);
    for (const item of [/log/i, /audit/i, /time/i, /request id/i]) expect(s).toMatch(item);
    expect(s).toMatch(/not (edit|change|delete)/i);
  });

  it('points to the walk-through record', () => {
    expect(section(/walk-through/i)).toContain('INCIDENT-WALKTHROUGH-v0.1.md');
  });

  it('is clean as a customer document', () => {
    expect(md).not.toMatch(/[A-Z]:[\\/]/);
    expect(md).not.toMatch(/\/(Users|home)\//);
    expect(md).not.toMatch(/Saurabh|NewPresales|Deepmindz/i);
    expect(md).not.toMatch(/password\s*[:=]|api[_-]?key\s*[:=]|secret\s*[:=]/i);
    expect(md).toMatch(/@status\s+built/);
    expect(md).toMatch(/@owasp A09 AC-SEC-PLT-59/);
  });
});
