/**
 * @file    consent.service.spec.ts
 * @module  Identity
 * @story   US-CUS01-002
 * @subtask ST-CUS01-002-BE-06
 * @tc      TC-CUS01-002-J01, TC-CUS01-002-J02, TC-CUS01-002-J03, TC-CUS01-002-J04, TC-CUS01-002-J05, TC-CUS01-002-S02, TC-CUS01-002-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the consent service gives the notice in plain text for the tenant of the context, stores the choices at registration, withdraws a choice for the caller only, refuses the learning record, and writes an audit entry for every change.
 */
import { describe, expect, it } from 'vitest';
import { BaseException } from '@libs/common';
import { NoticeNotFoundException } from '../errors/notice-not-found.exception.js';
import { ConsentNotice } from '../models/consent-notice.model.js';
import { ConsentChoicePolicy } from '../policies/consent-choice.policy.js';
import { InMemoryTenantSettings } from '../ports/tenant-settings.fakes.js';
import { InMemoryConsentNoticeRepository } from '../repositories/consent-notice/in-memory.fakes.js';
import { InMemoryConsentRecordRepository } from '../repositories/consent-record/in-memory.fakes.js';
import { ConsentService } from './consent.service.js';
import { NoticeTextCleaner } from './notice-text-cleaner.service.js';

const choices = [
  { key: 'learning-record', required: true, label: 'Learning <b>record</b>', text: 'Needed to show progress.' },
  { key: 'messages', required: false, label: 'Messages', text: 'Reminders.<script>x()</script>' },
  { key: 'improve-lessons', required: false, label: 'Improve', text: 'Better lessons.' },
] as const;
const notice = (over: Record<string, unknown> = {}) => ConsentNotice.from({
  id: 'n1', tenant_id: 't1', language: 'en', version: 'v1', summary: 'Short <i>summary</i>', choices: [...choices], never_kept_note: 'Nothing about children, no Aadhaar number, no face or voice recordings.', full_text: 'Full<script>evil()</script> text.', published_at: '2026-12-01T00:00:00.000Z', ...over,
} as never);

const setup = () => {
  const notices = new InMemoryConsentNoticeRepository();
  const records = new InMemoryConsentRecordRepository();
  const audit: Array<Record<string, unknown>> = [];
  const settings = new InMemoryTenantSettings();
  settings.seed('t1', { look: { programmeName: 'p', logo: 'l', assistantName: 'a', assistantLabel: 'b', languages: ['hi', 'en'] } });
  let tenant = 't1';
  let n = 0;
  const svc = new ConsentService({
    notices, records, cleaner: new NoticeTextCleaner(), policy: new ConsentChoicePolicy(), settings,
    tenant: { requireTenant: () => tenant }, tx: { run: async (work) => work({} as never) },
    audit: { record: async (e) => { audit.push(e as never); return {} as never; } },
    now: () => Date.parse('2026-12-27T10:00:00.000Z'), newId: () => `id-${(n += 1)}`,
  });
  return { svc, notices, records, audit, setTenant: (t: string) => { tenant = t; } };
};

describe('ConsentService.notice', () => {
  it('J01 gives the summary, the three choices, the never-kept note and the full text in the language', async () => {
    const { svc, notices } = setup();
    notices.add(notice());
    const v = await svc.notice('en');
    expect(v).toMatchObject({ noticeVersion: 'v1', language: 'en', summary: 'Short summary', fullText: 'Full text.' });
    expect(v.choices.map((c) => c.key)).toEqual(['learning-record', 'messages', 'improve-lessons']);
  });

  it('J02 marks the learning record as needed and no other choice', async () => {
    const { svc, notices } = setup();
    notices.add(notice());
    expect((await svc.notice('en')).choices.filter((c) => c.required).map((c) => c.key)).toEqual(['learning-record']);
  });

  it('J03 says that nothing is kept about children, no Aadhaar number and no face or voice recordings', async () => {
    const { svc, notices } = setup();
    notices.add(notice());
    expect((await svc.notice('en')).neverKept).toMatch(/children.*Aadhaar.*face or voice/);
  });

  it('S06 gives every text as plain text', async () => {
    const { svc, notices } = setup();
    notices.add(notice());
    const v = await svc.notice('en');
    expect(JSON.stringify(v)).not.toMatch(/<|>|script|evil|x\(\)/);
  });

  it('uses the first language of the tenant when none is asked for, and the tenant of the context only', async () => {
    const { svc, notices, setTenant } = setup();
    notices.add(notice({ language: 'hi', version: 'h1' }));
    notices.add(notice({ tenant_id: 't2', language: 'hi', version: 'other' }));
    expect((await svc.notice()).noticeVersion).toBe('h1');
    setTenant('t3');
    await expect(svc.notice('hi')).rejects.toBeInstanceOf(NoticeNotFoundException);
  });

  it('gives the standard 404 when there is no published notice', async () => {
    const { svc } = setup();
    const err = (await svc.notice('en').catch((e: unknown) => e)) as NoticeNotFoundException;
    expect(err).toBeInstanceOf(NoticeNotFoundException);
    expect(err.status).toBe(404);
  });
});

describe('ConsentService.record', () => {
  it('J05 stores one row per choice with the notice version, the language shown and the time, the learning record on', async () => {
    const { svc, records } = setup();
    await svc.record({ owner: { registrationId: 'r1' }, messages: true, improveLessons: false, noticeVersion: 'v1', languageShown: 'hi' });
    const rows = await records.findByOwner('t1', { registrationId: 'r1' });
    expect(rows.map((r) => [r.choice, r.given])).toEqual([['learning-record', true], ['messages', true], ['improve-lessons', false]]);
    expect(rows.every((r) => r.notice_version === 'v1' && r.language_shown === 'hi' && r.changed_at === '2026-12-27T10:00:00.000Z')).toBe(true);
  });

  it('S03 writes an audit entry that says what was given and holds no number or name', async () => {
    const { svc, audit } = setup();
    await svc.record({ owner: { registrationId: 'r1' }, messages: true, improveLessons: false, noticeVersion: 'v1', languageShown: 'en' });
    expect(audit).toHaveLength(1);
    expect(audit[0]).toMatchObject({ kind: 'action', result: 'applied', tenantId: 't1', actorId: 'r1' });
    expect(String(audit[0]!.what)).toBe('consent given: learning-record, messages (notice v1)');
  });
});

describe('ConsentService.withdraw', () => {
  const given = async (s: ReturnType<typeof setup>) => s.svc.record({ owner: { customerId: 'cu1' }, messages: true, improveLessons: true, noticeVersion: 'v1', languageShown: 'en' });

  it('J04 switches messages and improve-lessons off and returns the choices in force with the learning record on', async () => {
    const s = setup();
    await given(s);
    expect(await s.svc.withdraw({ callerId: 'cu1', choices: ['messages'] })).toEqual({ learningRecord: true, messages: false, improveLessons: true });
    expect(await s.svc.withdraw({ callerId: 'cu1', choices: ['improve-lessons'] })).toEqual({ learningRecord: true, messages: false, improveLessons: false });
  });

  it('a choice that is already off is ignored without an error and without a second audit entry', async () => {
    const s = setup();
    await given(s);
    await s.svc.withdraw({ callerId: 'cu1', choices: ['messages'] });
    const before = s.audit.length;
    expect((await s.svc.withdraw({ callerId: 'cu1', choices: ['messages'] })).messages).toBe(false);
    expect(s.audit).toHaveLength(before);
  });

  it('refuses the learning record with the standard 422 and changes nothing', async () => {
    const s = setup();
    await given(s);
    const err = (await s.svc.withdraw({ callerId: 'cu1', choices: ['learning-record', 'messages'] }).catch((e: unknown) => e)) as BaseException;
    expect(err.status).toBe(422);
    expect((await s.svc.withdraw({ callerId: 'cu1', choices: [] })).messages).toBe(true);
  });

  it('S02 refuses a record of another customer: access denied, nothing changes, the refusal is written', async () => {
    const s = setup();
    await given(s);
    const err = (await s.svc.withdraw({ callerId: 'cu2', ownerId: 'cu1', choices: ['messages'] }).catch((e: unknown) => e)) as BaseException;
    expect(err).toBeInstanceOf(BaseException);
    expect([err.status, err.code]).toEqual([403, 'ACCESS_DENIED']);
    expect((await s.records.findByOwner('t1', { customerId: 'cu1' })).find((r) => r.choice === 'messages')?.given).toBe(true);
    expect(s.audit.at(-1)).toMatchObject({ kind: 'refusal', result: 'refused', actorId: 'cu2' });
  });

  it('S02 a customer with no caller id from the token is refused', async () => {
    const s = setup();
    await expect(s.svc.withdraw({ callerId: '', choices: ['messages'] })).rejects.toMatchObject({ status: 403 });
  });

  it('S02 takes the tenant from the context: a customer of another tenant has nothing to withdraw', async () => {
    const s = setup();
    await given(s);
    s.setTenant('t2');
    const state = await s.svc.withdraw({ callerId: 'cu1', choices: ['messages'] });
    expect(state.messages).toBe(false);
    s.setTenant('t1');
    expect((await s.records.findByOwner('t1', { customerId: 'cu1' })).find((r) => r.choice === 'messages')?.given).toBe(true);
  });

  it('S03 writes an audit entry with who, what, when and result for a withdrawal, in the same transaction', async () => {
    const s = setup();
    await given(s);
    await s.svc.withdraw({ callerId: 'cu1', choices: ['messages', 'improve-lessons'] });
    expect(s.audit.at(-1)).toMatchObject({ kind: 'action', result: 'applied', tenantId: 't1', actorId: 'cu1', what: 'consent withdrawn: messages, improve-lessons' });
  });
});
