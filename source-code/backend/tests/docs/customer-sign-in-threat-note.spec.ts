/**
 * @file    customer-sign-in-threat-note.spec.ts
 * @module  Tests
 * @story   US-CUS01-004
 * @subtask ST-CUS01-004-IN-01
 * @tc      TC-CUS01-004-S05 (supporting)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the threat note of the customer sign-in keeps every part of the platform template, names the three abuse cases (code guessing, number harvesting, text message pumping) with a control for each, leaves no placeholder, and passes the platform threat note check. The reviewer signs once; that is a review, not a test.
 */
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = join(import.meta.dirname, '..', '..', '..', '..');
const NOTE = readFileSync(join(ROOT, 'docs', 'foundation', 'threat-notes', 'customer-sign-in.md'), 'utf8');
const { ThreatNoteCheck } = createRequire(import.meta.url)(join(import.meta.dirname, '..', '..', 'scripts', 'security-gates', 'check-threat-notes.cjs')) as {
  ThreatNoteCheck: new () => { checkNote(file: string, text: string): { rule: string }[] };
};

describe('threat note: customer sign-in', () => {
  it('passes the platform threat note check: every part, no placeholder, each abuse case has a control and each control answers a written abuse case', () => {
    expect(new ThreatNoteCheck().checkNote('customer-sign-in.md', NOTE)).toEqual([]);
  });

  it('names the three abuse cases of the card', () => {
    expect(NOTE).toMatch(/code guessing/i);
    expect(NOTE).toMatch(/number harvesting/i);
    expect(NOTE).toMatch(/text message pumping/i);
  });

  it('writes the control the card names for each case: 5 tries and lock and 5 minute life, neutral answer, 30 second wait and 5 an hour and address limit', () => {
    expect(NOTE).toMatch(/5 wrong tries/);
    expect(NOTE).toMatch(/lives 5 minutes/);
    expect(NOTE).toMatch(/same answer, the same body and about the same time/);
    expect(NOTE).toMatch(/every 30 seconds and 5 an hour/);
    expect(NOTE).toMatch(/limit per address/);
  });

  it('points each control to a criterion and a test id of this epic', () => {
    for (const ref of ['AC-SEC-CUS-04-01', 'AC-SEC-CUS-04-02', 'AC-SEC-CUS-02-02', 'AC-SEC-CUS-01-X-02', 'TC-CUS01-004-S01', 'TC-CUS01-004-S03']) expect(NOTE).toContain(ref);
  });

  it('holds a residual risk and a review table, and does not claim a signature that is not there', () => {
    expect(NOTE).toMatch(/## Residual risk\n\n\S/);
    expect(NOTE).toMatch(/Reviewed by \| Not signed yet/);
  });

  it('holds no local path, no client name and no secret value', () => {
    expect(NOTE).not.toMatch(/[A-Za-z]:[\\/]|\/Users\/|password\s*[:=]|secret\s*[:=]/i);
  });
});
