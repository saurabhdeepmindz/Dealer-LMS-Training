/**
 * @file    sms-send-job.service.spec.ts
 * @module  Messaging
 * @story   US-CUS01-011
 * @subtask ST-CUS01-011-BE-01
 * @tc      TC-CUS01-011-E01, TC-CUS01-011-E02, TC-CUS01-011-E03 (unit part)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the job sends the code in the language of the customer through the port of the tenant, turns every failure into a neutral one with a log line that holds no code, and on the last failure raises the alarm and marks the code as unsent.
 */
import { describe, expect, it } from 'vitest';
import { HmacSigner } from '@libs/common';
import { FieldCipher } from '@libs/infrastructure';
import { ProviderFailedException } from '../errors/provider-failed.exception.js';
import { InMemoryTextMessage } from '../ports/text-message.fakes.js';
import { OutboxDispatcher } from './outbox-dispatcher.service.js';
import { SMS_DEAD_LETTER_EVENT, SMS_SEND_EFFECT, SmsSendJob } from './sms-send-job.service.js';
import { SmsTemplate } from './sms-template.service.js';

void HmacSigner;
const keys = { async getKey(name: string) { return Buffer.alloc(32, name.length); }, async currentKeyId() { return 'k1'; } };
const cipher = new FieldCipher(keys);
const payload = async (over: Record<string, unknown> = {}) => ({ codeRecordId: 'oc-1', codeEncrypted: await cipher.encrypt('482915', 'otc.code'), mobileEncrypted: await cipher.encrypt('9876543210', 'customer.mobile'), language: 'en', ...over });

function setup(port = new InMemoryTextMessage()) {
  const logs: string[] = [];
  const events: { kind: string; detail?: unknown }[] = [];
  const unsent: [string, string][] = [];
  const job = new SmsSendJob({
    cipher, template: new SmsTemplate(), port, codes: { async markUnsent(t, id) { unsent.push([t, id]); return 1; } },
    events: { emit: (kind: string, detail?: unknown) => { events.push({ kind, detail }); } }, logger: { error: (m: string, c?: unknown) => { logs.push(m + JSON.stringify(c ?? {})); } },
    settings: { programmeName: 'Dealer Academy', lifeMinutes: 5 },
  });
  port.seed({ tenantId: 't-1', configured: true });
  return { job, port, logs, events, unsent };
}

describe('SmsSendJob.handle', () => {
  it('E01 decrypts the code and the number, writes the text in the language and sends it for the tenant of the entry', async () => {
    const s = setup();
    await s.job.handle(await payload(), { tenantId: 't-1' });
    expect(s.port.sent).toEqual([{ tenantId: 't-1', to: '9876543210', text: 'Dealer Academy: your code is 482915. It works for 5 minutes. Do not share it with anyone.' }]);
    await s.job.handle(await payload({ language: 'hi' }), { tenantId: 't-1' });
    expect(s.port.sent[1]!.text).toContain('आपका कोड 482915');
  });

  it('E02 another connector gets the same text and number with no change to the job: only the port differs', async () => {
    const a = setup();
    const b = setup(new InMemoryTextMessage());
    await a.job.handle(await payload(), { tenantId: 't-1' });
    await b.job.handle(await payload(), { tenantId: 't-1' });
    expect(a.port.sent).toEqual(b.port.sent);
    expect(a.port).not.toBe(b.port);
  });

  it('E03 a tenant whose connector is not set fails like any provider failure: neutral and retried', async () => {
    const s = setup();
    const e = await s.job.handle(await payload(), { tenantId: 't-unset' }).catch((x: unknown) => x);
    expect(e).toBeInstanceOf(ProviderFailedException);
    expect(s.port.sent).toHaveLength(0);
  });

  it('turns a provider failure into ProviderFailedException with no provider text, and the log names the effect and tenant only', async () => {
    const s = setup();
    s.port.failNext();
    const e = (await s.job.handle(await payload(), { tenantId: 't-1' }).catch((x: unknown) => x)) as ProviderFailedException;
    expect(e).toBeInstanceOf(ProviderFailedException);
    expect(JSON.stringify(e.toBody('r-1'))).not.toMatch(/stand-in|482915|9876543210/);
    expect(s.logs).toEqual([`text message send failed{"effect":"${SMS_SEND_EFFECT}","tenant":"t-1"}`]);
  });

  it('never logs the code or the number, whether the send works or fails', async () => {
    const s = setup();
    await s.job.handle(await payload(), { tenantId: 't-1' });
    s.port.failNext();
    await s.job.handle(await payload(), { tenantId: 't-1' }).catch(() => undefined);
    await s.job.handle(await payload({ codeEncrypted: 'not-encrypted' }), { tenantId: 't-1' }).catch(() => undefined);
    expect(s.logs.join(' ')).not.toMatch(/482915|9876543210|not-encrypted/);
  });

  it('refuses an entry with no tenant or an incomplete payload, without repeating the values', async () => {
    const s = setup();
    await expect(s.job.handle(await payload(), {})).rejects.toThrow(/no tenant/);
    for (const bad of [undefined, {}, { codeRecordId: 'x' }, await payload({ codeEncrypted: '' }), await payload({ mobileEncrypted: 5 })]) await expect(s.job.handle(bad as never, { tenantId: 't-1' })).rejects.toThrow(/not complete/);
    expect(s.port.sent).toHaveLength(0);
  });
});

describe('SmsSendJob.onDeadLetter', () => {
  it('E01 raises the alarm and marks the code record unsent for the tenant, and logs no code', async () => {
    const s = setup();
    await s.job.onDeadLetter(await payload(), { tenantId: 't-1' });
    expect(s.events).toEqual([{ kind: SMS_DEAD_LETTER_EVENT, detail: { tenant: 't-1' } }]);
    expect(s.unsent).toEqual([['t-1', 'oc-1']]);
    expect(s.logs.join(' ')).not.toMatch(/482915|9876543210/);
  });

  it('raises the alarm even when marking the code fails, and passes the failure on', async () => {
    const s = setup();
    const broken = new SmsSendJob({
      cipher, template: new SmsTemplate(), port: s.port, codes: { async markUnsent() { throw new Error('data store down'); } },
      events: { emit: (kind: string) => { s.events.push({ kind }); } }, logger: { error: () => undefined }, settings: { programmeName: 'Dealer Academy', lifeMinutes: 5 },
    });
    await expect(broken.onDeadLetter(await payload(), { tenantId: 't-1' })).rejects.toThrow(/data store down/);
    expect(s.events.map((e) => e.kind)).toEqual([SMS_DEAD_LETTER_EVENT]);
  });

  it('refuses an entry with no tenant or an incomplete payload', async () => {
    const s = setup();
    await expect(s.job.onDeadLetter(await payload(), {})).rejects.toThrow(/no tenant/);
    await expect(s.job.onDeadLetter({} as never, { tenantId: 't-1' })).rejects.toThrow(/not complete/);
  });
});

describe('SmsSendJob.register', () => {
  it('registers the handler and the dead-letter handler of sms.send-code on the dispatcher, with the tenant of the entry', async () => {
    const s = setup();
    const dispatcher = new OutboxDispatcher();
    s.job.register(dispatcher);
    await dispatcher.dispatch({ effect: SMS_SEND_EFFECT, payload: await payload(), tenant_id: 't-1' });
    expect(s.port.sent).toHaveLength(1);
    await dispatcher.deadLetter({ effect: SMS_SEND_EFFECT, payload: await payload(), tenant_id: 't-1' });
    expect(s.unsent).toEqual([['t-1', 'oc-1']]);
    expect(() => s.job.register(dispatcher)).toThrow(/already registered/);
  });
});
