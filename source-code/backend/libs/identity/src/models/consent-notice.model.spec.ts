/**
 * @file    consent-notice.model.spec.ts
 * @module  Identity
 * @story   US-CUS01-002
 * @subtask ST-CUS01-002-BE-09
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the notice record keeps its columns, refuses a row that breaks the rules (the learning record is the one required choice) and every read is tenant-scoped.
 */
import { describe, expect, it } from 'vitest';
import { TenantContext } from '@libs/database';
import { ConsentNotice } from './consent-notice.model.js';

const choices = [
  { key: 'learning-record', required: true, label: 'Learning record', text: 'Needed to show your progress.' },
  { key: 'messages', required: false, label: 'Messages', text: 'Reminders by text message.' },
  { key: 'improve-lessons', required: false, label: 'Improve the lessons', text: 'Use answers to improve lessons.' },
] as const;
const row = (over: Record<string, unknown> = {}) => ({
  id: 'n1', tenant_id: 't1', language: 'en', version: 'v1', summary: 'Short summary', choices: [...choices], never_kept_note: 'Nothing about children is kept.', full_text: 'The full text.', published_at: '2026-12-27T10:00:00.000Z', ...over,
}) as never;

describe('ConsentNotice', () => {
  it('keeps the columns of a good row and copies the choices', () => {
    const n = ConsentNotice.from(row());
    expect(n).toMatchObject({ id: 'n1', tenant_id: 't1', language: 'en', version: 'v1', never_kept_note: 'Nothing about children is kept.' });
    expect(n.choices).toHaveLength(3);
    expect(n.choices).not.toBe(choices);
  });

  it('refuses a missing text, a missing choice list and a bad date', () => {
    for (const bad of [{ summary: '' }, { full_text: ' ' }, { never_kept_note: undefined }, { choices: [] }, { choices: 'x' }, { published_at: 'no' }, { id: '' }, { tenant_id: 3 }]) {
      expect(() => ConsentNotice.from(row(bad))).toThrow(/ConsentNotice/);
    }
  });

  it('the learning record is the one required choice: no other required, no duplicate, none missing, no unknown key', () => {
    expect(() => ConsentNotice.from(row({ choices: [{ ...choices[0], required: false }, choices[1], choices[2]] }))).toThrow(/learning record/);
    expect(() => ConsentNotice.from(row({ choices: [choices[1], choices[2]] }))).toThrow(/learning record/);
    expect(() => ConsentNotice.from(row({ choices: [choices[0], choices[0]] }))).toThrow(/learning record/);
    expect(() => ConsentNotice.from(row({ choices: [choices[0], { ...choices[1], required: true }] }))).toThrow(/only the learning record/);
    expect(() => ConsentNotice.from(row({ choices: [choices[0], { key: 'photos', required: false, label: 'x', text: 'y' }] }))).toThrow(/not valid/);
  });

  it('every read is tenant-scoped: the tenant condition comes from the request context', () => {
    const ctx = new TenantContext();
    const conditions: Array<[string, unknown]> = [];
    const q = { where(col: string, v: unknown) { conditions.push([col, v]); return this; } };
    ctx.run({ tenantId: 't1' }, () => ConsentNotice.forTenant(q));
    expect(conditions).toEqual([['tenant_id', 't1']]);
    expect(() => ConsentNotice.forTenant(q)).toThrow();
  });
});
