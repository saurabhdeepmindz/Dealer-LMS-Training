/**
 * @file    check-threat-notes.spec.ts
 * @module  Scripts
 * @story   US-PLT01-005
 * @subtask ST-PLT01-005-IN-02
 * @tc      TC-PLT01-005-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the check reads the threat notes of the sensitive flows and refuses a note that is not complete, an abuse case
 * with no control, a control with no abuse case, a copy that still has template placeholders, or a flow that has no note.
 */
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

const SCRIPT = join(import.meta.dirname, 'check-threat-notes.cjs');
const REAL_NOTES = join(import.meta.dirname, '..', '..', '..', '..', 'docs', 'foundation', 'threat-notes');
type Finding = { rule: string; file?: string; detail?: string };
const { ThreatNoteCheck } = createRequire(import.meta.url)(SCRIPT) as {
  ThreatNoteCheck: new () => { run(o: { notesDir: string; flows?: string[] }): Finding[] };
};

const GOOD = `# Threat note: sign-in

## Flow

| Item | Value |
|---|---|
| Flow | sign-in |

## Abuse cases

| Abuse case | Who | How |
|---|---|---|
| A1 | outsider | guesses passwords one after another |
| A2 | outsider | replays a stolen refresh value |

## Controls

| Control | Answers | Where it is built or tested |
|---|---|---|
| lock-out after repeated failures | A1 | AC-SEC-PLT-39 |
| refresh value used once, reuse ends the session | A2 | AC-SEC-PLT-46 |

## Residual risk

A slow guess over many accounts is watched by the alerts.

## Review

| Item | Value |
|---|---|
| Reviewed by | lead |
`;

let dir: string;
const note = (name: string, text: string) => writeFileSync(join(dir, `THREAT-NOTE-${name}.md`), text);
const rulesOf = (flows?: string[]) => new ThreatNoteCheck().run({ notesDir: dir, flows }).map((f) => f.rule);

beforeAll(() => {
  dir = mkdtempSync(join(tmpdir(), 'threat-notes-'));
});
afterAll(() => rmSync(dir, { recursive: true, force: true }));
const reset = () => {
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
};

describe('ThreatNoteCheck.run', () => {
  it('passes a complete note', () => {
    reset();
    note('sign-in', GOOD);
    expect(rulesOf()).toEqual([]);
  });

  it('ignores the template itself', () => {
    reset();
    note('TEMPLATE', '# not a note');
    expect(rulesOf()).toEqual([]);
  });

  it('refuses a note with a missing part', () => {
    reset();
    note('sign-in', GOOD.replace('## Residual risk', '## Something else'));
    expect(rulesOf()).toContain('missing-part');
  });

  it('refuses a note with no abuse case or no control', () => {
    reset();
    note('a', GOOD.replace(/\| A1 \|.*\n/, '').replace(/\| A2 \|.*\n/, '').replace(/\| lock-out.*\n/, '').replace(/\| refresh value.*\n/, ''));
    const rules = rulesOf();
    expect(rules).toContain('no-abuse-case');
    expect(rules).toContain('no-control');
  });

  it('refuses an abuse case that no control answers', () => {
    reset();
    note('sign-in', GOOD.replace(/\| refresh value.*\n/, ''));
    const found = new ThreatNoteCheck().run({ notesDir: dir });
    expect(found).toContainEqual(expect.objectContaining({ rule: 'abuse-without-control', detail: 'A2' }));
  });

  it('refuses a control that answers an abuse case that is not written', () => {
    reset();
    note('sign-in', GOOD.replace('| A1 | AC-SEC-PLT-39 |', '| A9 | AC-SEC-PLT-39 |'));
    expect(rulesOf()).toContain('control-without-abuse');
  });

  it('refuses a copy that still has the template placeholders', () => {
    reset();
    note('sign-in', GOOD.replace('guesses passwords one after another', '<what they do, in one sentence>'));
    expect(rulesOf()).toContain('placeholder-left');
  });

  it('refuses a sensitive flow that has no note at all', () => {
    reset();
    note('sign-in', GOOD);
    const found = new ThreatNoteCheck().run({ notesDir: dir, flows: ['sign-in', 'money'] });
    expect(found).toContainEqual(expect.objectContaining({ rule: 'missing-note', detail: 'money' }));
    expect(found.filter((f) => f.detail === 'sign-in')).toHaveLength(0);
  });

  it('refuses a folder that does not exist', () => {
    expect(() => new ThreatNoteCheck().run({ notesDir: join(dir, 'nope') })).toThrow();
  });

  it('passes on the real notes folder of the project (the template is there and is not a note)', () => {
    expect(new ThreatNoteCheck().run({ notesDir: REAL_NOTES })).toEqual([]);
  });
});

describe('check-threat-notes.cjs on the command line', () => {
  it('exits 0 on a good folder and 1 on a bad one, and says so', () => {
    reset();
    note('sign-in', GOOD);
    const ok = spawnSync('node', [SCRIPT, '--notes', dir], { encoding: 'utf8' });
    expect(ok.status).toBe(0);
    expect(ok.stdout).toContain('Threat note check: PASS');
    note('bad', GOOD.replace('## Review', '## Nothing'));
    const bad = spawnSync('node', [SCRIPT, '--notes', dir], { encoding: 'utf8' });
    expect(bad.status).toBe(1);
    expect(bad.stdout).toContain('missing-part');
  });

  it('exits 2 with a usage line when --notes is missing', () => {
    expect(spawnSync('node', [SCRIPT], { encoding: 'utf8' }).status).toBe(2);
  });
});
