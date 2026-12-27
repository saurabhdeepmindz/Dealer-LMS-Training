/**
 * @file    contract.spec.ts
 * @module  Identity
 * @story   US-CUS01-002
 * @subtask ST-CUS01-002-BE-11
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the notice repository gives the newest published notice of the tenant in the language, never one of another tenant, and nothing when none is published yet.
 */
import { describe, expect, it } from 'vitest';
import { ConsentNotice } from '../../models/consent-notice.model.js';
import { ConsentNoticeRepository } from './contract.js';
import { InMemoryConsentNoticeRepository } from './in-memory.fakes.js';

const notice = (over: Record<string, unknown> = {}) => ConsentNotice.from({
  id: 'n1', tenant_id: 't1', language: 'en', version: 'v1', summary: 's', choices: [{ key: 'learning-record', required: true, label: 'l', text: 't' }], never_kept_note: 'n', full_text: 'f', published_at: '2026-12-01T00:00:00.000Z', ...over,
} as never);
const AT = '2026-12-27T10:00:00.000Z';

describe('ConsentNoticeRepository contract (in-memory)', () => {
  it('is the contract the fake implements', () => {
    expect(new InMemoryConsentNoticeRepository()).toBeInstanceOf(ConsentNoticeRepository);
  });

  it('gives the newest published notice in the language', async () => {
    const repo = new InMemoryConsentNoticeRepository();
    repo.add(notice({ id: 'old', version: 'v1', published_at: '2026-11-01T00:00:00.000Z' }));
    repo.add(notice({ id: 'new', version: 'v2', published_at: '2026-12-01T00:00:00.000Z' }));
    expect((await repo.findCurrent('t1', 'en', AT))?.version).toBe('v2');
  });

  it('does not give a notice that is not published yet', async () => {
    const repo = new InMemoryConsentNoticeRepository();
    repo.add(notice({ published_at: '2027-01-01T00:00:00.000Z' }));
    expect(await repo.findCurrent('t1', 'en', AT)).toBeUndefined();
  });

  it('never gives a notice of another tenant or another language', async () => {
    const repo = new InMemoryConsentNoticeRepository();
    repo.add(notice({ tenant_id: 't2' }));
    repo.add(notice({ language: 'hi' }));
    expect(await repo.findCurrent('t1', 'en', AT)).toBeUndefined();
    expect((await repo.findCurrent('t1', 'hi', AT))?.language).toBe('hi');
  });
});
