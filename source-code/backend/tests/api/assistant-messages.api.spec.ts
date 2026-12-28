/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/assistant-messages.api.spec.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-006-IN-01
 * @story US-CUS04-006
 * @contract API-AST-06
 * @tc TC-CUS04-006-P01..P05, S01, C06
 * @slice 6  @action new  @kind test
 */

/** In plain words: walks API-AST-06 from end to end: both languages with the times, the standard wording, a refused caller and two tenants side by side. */
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { buildAssistantWorld, MESSAGES_PATH } from './assistant-api.world.js';
import type { AssistantWorld } from './assistant-api.world.js';

let w: AssistantWorld;
beforeEach(async () => { w = await buildAssistantWorld(); });
afterEach(async () => w?.app.close());

const find = (data: { messages: Array<{ key: string; en?: string; hi?: string }> }, key: string) => data.messages.find((m) => m.key === key);

describe('AssistantMessagesApiSpec (API-AST-06)', () => {
  it('TC-CUS04-006-P01 and C06: gives the contract shape with the default wait message and the times', async () => {
    const res = await w.readMessages();
    expect(res.status).toBe(200);
    expect(Object.keys(res.body.data).sort()).toEqual(['contact', 'messages', 'offerWrittenAnswer', 'waitSeconds']);
    expect(find(res.body.data, 'think')?.en).toBe('Let me think about that.');
    expect(res.body.data.waitSeconds).toEqual({ think: 3, still: 8, slow: 15, apologise: 30 });
    expect(res.headers['cache-control']).toContain('no-store');
  });

  it('TC-CUS04-006-P02: holds the "only approved answers" message', async () => {
    expect(find((await w.readMessages()).body.data, 'approved_only')?.en).toContain('approved answers');
  });

  it('TC-CUS04-006-P03: carries the contact the tenant has set', async () => {
    w.messages.seed('t1', { contact: { label: 'Sharma Motors', address: 'Jaipur' } });
    expect((await w.readMessages()).body.data.contact).toEqual({ label: 'Sharma Motors', address: 'Jaipur' });
  });

  it('TC-CUS04-006-P04 and P05: the tenant wording applies, and an empty one keeps the standard wording', async () => {
    w.messages.seed('t1', { messages: { think: { en: 'One moment.' }, rude: { en: '' } } });
    const { data } = (await w.readMessages()).body;
    expect(find(data, 'think')?.en).toBe('One moment.');
    expect(find(data, 'rude')?.en).toBe('Let us get back to road safety.');
    expect(data.messages.every((m: { en: string; hi: string }) => m.en && m.hi)).toBe(true);
  });

  it('answers with the standard wording and raises the alarm when the tenant has no set', async () => {
    const { MessageSetMissingException } = await import('@libs/assistant');
    w.messages.failNext(new MessageSetMissingException());
    const res = await w.readMessages();
    expect([res.status, w.alarms]).toEqual([200, ['assistant_messages_missing']]);
  });

  it('TC-CUS04-006-S01: refuses a caller with no session, logs it, and logs a known caller without the right', async () => {
    const none = await w.readMessages('', null);
    expect([none.status, none.body.code]).toEqual([401, expect.any(String)]);
    expect(JSON.stringify(none.body)).not.toContain('think');
    const forged = await w.readMessages('', 'forged-token');
    expect(forged.status).toBe(401);
    expect(w.securityLog).toEqual([['access_unauthenticated', { route: `GET ${MESSAGES_PATH}` }], ['access_unauthenticated', { route: `GET ${MESSAGES_PATH}` }]]);
    const known = await w.readMessages('', 'norights-token');
    expect([known.status, w.refusals.length]).toEqual([403, 1]);
  });

  it('refuses a field that is not in the contract', async () => {
    const res = await w.readMessages('?tenantId=t2');
    expect(res.status).toBe(422);
    expect(JSON.stringify(res.body)).toContain('tenantId');
  });

  it('never gives one tenant the wording or contact of another', async () => {
    expect(JSON.stringify((await w.readMessages()).body)).not.toMatch(/Tara|Other dealer/);
    expect(find((await w.readMessages('', 'tenant2-token')).body.data, 'think')?.en).toBe('Tara is thinking.');
  });
});
