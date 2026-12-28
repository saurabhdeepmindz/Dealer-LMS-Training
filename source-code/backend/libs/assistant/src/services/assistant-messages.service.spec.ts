/**
 * @file    assistant-messages.service.spec.ts
 * @module  Assistant
 * @story   US-CUS04-006
 * @subtask ST-CUS04-006-BE-04
 * @tc      TC-CUS04-006-J01, J02, J03, J04, J05
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the messages of one tenant, every case filled, none empty.
 */
import { describe, expect, it } from 'vitest';
import { MESSAGE_KEYS, StandardWording } from '../constants/standard-wording.js';
import { InMemoryTenantMessages } from '../ports/tenant-messages.fakes.js';
import type { TenantMessages } from '../ports/tenant-messages.port.js';
import { AssistantMessagesService, MESSAGES_MISSING_EVENT } from './assistant-messages.service.js';

const build = (set?: TenantMessages) => {
  const port = new InMemoryTenantMessages();
  if (set) port.seed('t1', set);
  port.seed('t2', { messages: { think: { en: 'Other tenant' } }, contact: { label: 'Other dealer' } });
  const alarms: string[] = [];
  const service = new AssistantMessagesService({ tenant: { requireTenant: () => 't1' }, messages: port, events: { emit: (kind) => void alarms.push(kind) } });
  return { service, port, alarms };
};
const byKey = async (set: TenantMessages, key: string) => (await build(set).service.read()).messages.find((m) => m.key === key);

describe('AssistantMessagesService.read', () => {
  it('TC-CUS04-006-J01: gives the default wait message and lets the tenant set wording and time in each language', async () => {
    const standard = await build({}).service.read();
    expect(standard.messages.find((m) => m.key === 'think')?.en).toBe('Let me think about that.');
    expect(standard.waitSeconds.think).toBe(3);
    const own = await build({ messages: { think: { en: 'One moment.', hi: 'एक क्षण।' } }, waitSeconds: { think: 5 } }).service.read();
    expect(own.messages.find((m) => m.key === 'think')).toEqual({ key: 'think', en: 'One moment.', hi: 'एक क्षण।' });
    expect(own.waitSeconds).toEqual({ think: 5, still: 8, slow: 15, apologise: 30 });
  });

  it('TC-CUS04-006-J02: holds the message for "only approved answers now"', async () => {
    expect((await byKey({}, 'approved_only'))?.en).toBe('I can answer only from approved answers now.');
  });

  it('TC-CUS04-006-J03: carries the contact the tenant has set with the person-needed message', async () => {
    const out = await build({ contact: { label: 'Sharma Motors', address: 'Jaipur, 1800 000 000' } }).service.read();
    expect(out.contact).toEqual({ label: 'Sharma Motors', address: 'Jaipur, 1800 000 000' });
    expect(out.messages.some((m) => m.key === 'person_needed')).toBe(true);
    expect((await build({}).service.read()).contact).toEqual({ label: null, address: null });
  });

  it('TC-CUS04-006-J04: every case has one message from the tenant set or the platform, in both languages', async () => {
    const out = await build({}).service.read();
    expect(out.messages.map((m) => m.key)).toEqual([...MESSAGE_KEYS]);
    for (const m of out.messages) expect([m.en, m.hi].every((v) => typeof v === 'string' && v.trim() !== '')).toBe(true);
  });

  it('TC-CUS04-006-J05: a changed wording applies, and a blank, wrong-typed or very long one keeps the standard wording', async () => {
    const set = { messages: { rude: { en: 'Kindly.', hi: '   ' }, empty: { en: 42 as never }, outside: { en: 'x'.repeat(10_000) } }, waitSeconds: { still: -1, slow: 1.5 } } as TenantMessages;
    const out = await build(set).service.read();
    const get = (k: string) => out.messages.find((m) => m.key === k);
    expect(get('rude')).toEqual({ key: 'rude', en: 'Kindly.', hi: StandardWording.MESSAGES.rude.hi });
    expect(get('empty')?.en).toBe(StandardWording.MESSAGES.empty.en);
    expect(get('outside')?.en).toBe(StandardWording.MESSAGES.outside.en);
    expect(out.waitSeconds).toEqual(StandardWording.WAIT_SECONDS);
  });

  it('TC-CUS04-006-N01: a tenant with no set gets the standard wording and an alarm is raised', async () => {
    const { service, alarms } = build();
    const out = await service.read();
    expect(out.messages).toHaveLength(MESSAGE_KEYS.length);
    expect(out.offerWrittenAnswer).toBe(true);
    expect(alarms).toEqual([MESSAGES_MISSING_EVENT]);
  });

  it('TC-CUS04-006-N03: returns only the languages the tenant offers', async () => {
    const out = await build({ languages: ['en'] }).service.read();
    expect(out.messages.every((m) => m.en && m.hi === undefined)).toBe(true);
  });

  it('never gives the wording or contact of another tenant', async () => {
    expect(JSON.stringify(await build({}).service.read())).not.toContain('Other');
  });

  it('passes on any other failure of the source', async () => {
    const { service, port } = build({});
    port.failNext(new Error('down'));
    await expect(service.read()).rejects.toThrow('down');
  });
});
