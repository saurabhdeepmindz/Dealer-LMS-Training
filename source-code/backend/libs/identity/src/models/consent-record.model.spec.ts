/**
 * @file    consent-record.model.spec.ts
 * @module  Identity
 * @story   US-CUS01-002
 * @subtask ST-CUS01-002-BE-10
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the consent record keeps one row per choice with one owner, the learning record is always given, no other column is accepted and every read is tenant-scoped.
 */
import { describe, expect, it } from 'vitest';
import { TenantContext } from '@libs/database';
import { ConsentRecord } from './consent-record.model.js';

const row = (over: Record<string, unknown> = {}) => ({
  id: 'c1', tenant_id: 't1', customer_id: 'cu1', registration_id: null, choice: 'messages', given: true, notice_version: 'v1', language_shown: 'en', changed_at: '2026-12-27T10:00:00.000Z', ...over,
}) as never;

describe('ConsentRecord', () => {
  it('keeps the columns of a good row for a customer or for a registration', () => {
    expect(ConsentRecord.from(row())).toMatchObject({ choice: 'messages', given: true, notice_version: 'v1', language_shown: 'en', customer_id: 'cu1' });
    expect(ConsentRecord.from(row({ customer_id: null, registration_id: 'r1' }))).toMatchObject({ registration_id: 'r1', customer_id: null });
  });

  it('shows the choice, the notice version, the language shown and the time it was made', () => {
    const r = ConsentRecord.from(row({ choice: 'improve-lessons', given: false }));
    expect([r.choice, r.given, r.notice_version, r.language_shown, r.changed_at]).toEqual(['improve-lessons', false, 'v1', 'en', '2026-12-27T10:00:00.000Z']);
  });

  it('belongs to exactly one owner', () => {
    expect(() => ConsentRecord.from(row({ customer_id: null, registration_id: null }))).toThrow(/exactly one/);
    expect(() => ConsentRecord.from(row({ registration_id: 'r1' }))).toThrow(/exactly one/);
  });

  it('the learning record is always given and an unknown choice is refused', () => {
    expect(ConsentRecord.from(row({ choice: 'learning-record', given: true })).given).toBe(true);
    expect(() => ConsentRecord.from(row({ choice: 'learning-record', given: false }))).toThrow(/always given/);
    expect(() => ConsentRecord.from(row({ choice: 'photos' }))).toThrow(/not known/);
  });

  it('has no field for a child, an identity document number, or a face or voice recording', () => {
    for (const field of ['child_name', 'aadhaar_number', 'face_image', 'voice_recording', 'identity_document']) {
      expect(() => ConsentRecord.from(row({ [field]: 'x' }))).toThrow(/not part of a consent record/);
    }
  });

  it('refuses a missing text, a non-boolean given and a bad date', () => {
    for (const bad of [{ notice_version: '' }, { language_shown: undefined }, { given: 'yes' }, { changed_at: 'x' }, { id: '' }]) {
      expect(() => ConsentRecord.from(row(bad))).toThrow(/ConsentRecord/);
    }
  });

  it('every read is tenant-scoped: the tenant condition comes from the request context', () => {
    const ctx = new TenantContext();
    const conditions: Array<[string, unknown]> = [];
    const q = { where(col: string, v: unknown) { conditions.push([col, v]); return this; } };
    ctx.run({ tenantId: 't9' }, () => ConsentRecord.forTenant(q));
    expect(conditions).toEqual([['tenant_id', 't9']]);
  });
});
