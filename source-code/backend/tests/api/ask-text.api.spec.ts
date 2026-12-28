/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/ask-text.api.spec.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-003-IN-01
 * @story US-CUS04-003
 * @contract API-AST-03
 * @slice 3  @action new  @kind test
 */

import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { buildQuestionWorld } from './question-api.world.js';

type World = Awaited<ReturnType<typeof buildQuestionWorld>>;
let w: World;
beforeEach(async () => { w = await buildQuestionWorld(); });
afterEach(async () => { await w.app.close(); });

const chat = (kind: string, more: object = {}) => ({ kind, text: 'CHAT WORDS', videoId: null, fallback: false, label: null, checked: true, unanswered: false, ...more });
const q = (text: string, language = 'en') => ({ text, language });

describe('API-AST-03 POST assistant/ask/text', () => {
  it('TC-CUS04-003-P01 and C03: an approved answer with its signed video, one log and one audit entry', async () => {
    const res = await w.ask();
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ data: { kind: 'approved', text: 'Keep a safe gap.', label: null, videoAddress: 'https://video.example/t1/v1?expires=1', messageKey: null } });
    expect(res.headers['cache-control']).toContain('no-store');
    expect([w.log.entries.length, w.audit.length]).toEqual([1, 1]);
    expect(w.chat.asked[0]).toMatchObject({ tenantId: 't1', customerId: 'c1', language: 'en', chipId: null, limits: { maxChars: 300 } });
  });

  it('a model answer carries its label, no video, and is kept as unanswered', async () => {
    w.chat.answers(chat('model', { label: 'Agent response', videoId: 'v9', fallback: true }));
    const res = await w.ask(q('मेरी बाइक क्यों फिसलती है?', 'hi'));
    expect(res.body.data).toMatchObject({ kind: 'model', label: 'Agent response', videoAddress: null });
    expect(w.unanswered.records).toHaveLength(1);
  });

  it('TC-CUS04-003-P03 and P04: an empty box, marks and another script never reach the chat', async () => {
    for (const [text, kind, messageKey] of [['   ', 'empty', 'empty'], ['?!?! 123', 'unreadable', 'unclear'], ['我的摩托车', 'wrong-language', 'language']] as const) {
      const res = await w.ask(q(text));
      expect([res.status, res.body.data.kind, res.body.data.messageKey]).toEqual([200, kind, messageKey]);
      expect(res.body.data.text).not.toContain(text);
    }
    expect([w.chat.asked.length, w.unanswered.records.length]).toEqual([0, 0]);
  });

  it('TC-CUS04-003-S01 and P05: an empty, too long or wrong-language question is 422 naming the field, nothing saved', async () => {
    for (const [body, field] of [[q(''), 'text'], [q('x'.repeat(301)), 'text'], [q('hi', 'fr'), 'language'], [{ language: 'en' }, 'text'], [{ ...q('a b'), tenantId: 't2' }, 'tenantId']] as const) {
      const res = await w.ask(body);
      expect([res.status, res.body.error?.code ?? res.body.code]).toEqual([422, 'VALIDATION_FAILED']);
      expect((res.body.error?.fields ?? res.body.fields).map((f: { field: string }) => f.field)).toContain(field);
    }
    expect([w.chat.asked.length, w.log.entries.length]).toEqual([0, 0]);
  });

  it('TC-CUS04-003-S01: a chip id may be null; hostile text is passed as plain text', async () => {
    const hostile = "<script>alert(1)</script> ' OR 1=1 --";
    expect((await w.ask({ text: hostile, language: 'en', chipId: null })).status).toBe(200);
    expect(w.chat.asked[0]!.text).toBe(hostile);
  });

  it('TC-CUS04-003-P02: a second question while the first is unanswered is 409 and the first stays', async () => {
    w.cache.held.set('ast:busy:t1:c1', '1');
    expect((await w.ask()).status).toBe(409);
    expect(w.chat.asked).toHaveLength(0);
    expect(w.cache.held.has('ast:busy:t1:c1')).toBe(true);
  });

  it('TC-CUS04-003-S02: the same key gives the first answer and no second log', async () => {
    const key = 'same-key-000000001';
    const first = await w.ask(undefined, { key });
    const second = await w.ask(undefined, { key });
    expect([second.status, second.body]).toEqual([200, first.body]);
    expect([w.chat.asked.length, w.log.entries.length, w.audit.length]).toEqual([1, 1, 1]);
    expect((await w.ask(undefined, { key: null })).status).toBe(422);
  });

  it('TC-CUS04-003-S03: more questions in a minute than the rate are limited with the standard error', async () => {
    const statuses: number[] = [];
    for (let i = 0; i < 11; i += 1) statuses.push((await w.ask()).status);
    expect([statuses.slice(0, 10).every((s) => s === 200), statuses[10]]).toEqual([true, 429]);
  });

  it('TC-CUS04-003-P06: a rude message gets a calm reply without its words, and examples at the tenant number', async () => {
    w.chat.answers(chat('rude'));
    const answers = [];
    for (let i = 0; i < 3; i += 1) answers.push((await w.ask(q('you stupid thing'))).body.data);
    expect(answers.map((a) => [a.messageKey, a.suggestions === undefined])).toEqual([['rude', true], ['rude', true], ['rude', false]]);
    expect(answers[0].text).not.toMatch(/stupid|CHAT WORDS/);
  });

  it('TC-CUS04-003-P07: outside questions in a row give examples; an answered question starts again', async () => {
    w.chat.answers(chat('outside'));
    expect((await w.ask()).body.data.suggestions).toBeUndefined();
    expect((await w.ask()).body.data.suggestions).toEqual([{ chipId: 'a1', text: 'How do I check my helmet?' }]);
    w.chat.answers(chat('approved'));
    await w.ask();
    w.chat.answers(chat('outside'));
    expect((await w.ask()).body.data.suggestions).toBeUndefined();
  });

  it('TC-CUS04-003-S04 and S05: a failing or late chat shows nothing: 503 with the tenant try-again message', async () => {
    w.chat.failNext(new Error('provider acme: key sk-123 refused at /v1/chat'));
    const failed = await w.ask();
    w.chat.hangNext();
    const late = await w.ask();
    for (const res of [failed, late]) {
      expect(res.status).toBe(503);
      expect(JSON.stringify(res.body)).not.toMatch(/acme|sk-123|\/v1\/|stack/);
    }
    expect(w.log.entries).toHaveLength(0);
    expect(w.cache.held.has('ast:busy:t1:c1')).toBe(false);
  });

  it('is refused without a session (401, logged) and without the permission (403)', async () => {
    expect((await w.ask(undefined, { token: null })).status).toBe(401);
    expect((await w.ask(undefined, { token: 'norights-token' })).status).toBe(403);
    expect(w.lines.some((l) => l.startsWith('access_unauthenticated'))).toBe(true);
    expect(w.chat.asked).toHaveLength(0);
  });

  it('uses the tenant of the session for wording and video', async () => {
    w.chat.answers(chat('outside'));
    expect((await w.ask(undefined, { token: 'tenant2-token' })).body.data.text).toBe('Tara cannot help with that.');
    expect(w.chat.asked[0]!.tenantId).toBe('t2');
  });
});
