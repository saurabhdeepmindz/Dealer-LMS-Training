/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/ask-speech.api.spec.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-004-IN-01
 * @story US-CUS04-004
 * @contract API-AST-04
 * @slice 4  @action new  @kind test
 */

import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { buildQuestionWorld } from './question-api.world.js';
import { wav, webm } from '../../libs/assistant/src/services/question.world.js';

type World = Awaited<ReturnType<typeof buildQuestionWorld>>;
let w: World;
beforeEach(async () => { w = await buildQuestionWorld(); });
afterEach(async () => { await w.app.close(); });

const gone = () => w.clips.every((clip) => clip.every((b) => b === 0));

describe('API-AST-04 POST assistant/ask/speech', () => {
  it('TC-CUS04-004-P01 and C04: the words come back as the question, with the answer, and the clip is deleted', async () => {
    const res = await w.say(wav(2));
    expect(res.status).toBe(200);
    expect(res.body.data).toMatchObject({ question: 'How do I check my brakes?', kind: 'approved', text: 'Keep a safe gap.' });
    expect([w.clips.length, gone()]).toEqual([1, true]);
  });

  it('TC-CUS04-004-P02: a spoken question outside the guardrails is shown and refused like a typed one', async () => {
    w.chat.answers({ kind: 'outside', text: 'x', videoId: null, fallback: false, label: null, checked: true, unanswered: false });
    const res = await w.say(wav(2));
    expect(res.body.data).toMatchObject({ question: 'How do I check my brakes?', kind: 'outside-guardrails', messageKey: 'outside' });
  });

  it('TC-CUS04-004-P03: empty or unclear speech makes no question and asks to repeat or type', async () => {
    w.speech.says('  ');
    const res = await w.say(wav(2));
    expect([res.status, res.body.data.kind, res.body.data.messageKey, res.body.data.question]).toEqual([200, 'unreadable', 'unclear', '']);
    expect(w.chat.asked).toHaveLength(0);
  });

  it('TC-CUS04-004-S01 and P04: a wrong type or a long clip is 422, a large one 413, none is passed on', async () => {
    for (const [bytes, status] of [[new TextEncoder().encode('<?php echo 1; ?>'), 422], [wav(31), 422], [webm(3_100_000), 413], [webm(6_500_000), 413]] as const) {
      expect((await w.say(bytes)).status).toBe(status);
    }
    expect((await w.say(null)).status).toBe(422);
    expect((await w.say(wav(1), { field: 'other' })).status).toBeLessThan(500);
    expect(w.clips).toHaveLength(0);
    expect(w.chat.asked).toHaveLength(0);
  });

  it('TC-CUS04-004-S02: a failing or late provider gives the try-again message and the clip is deleted', async () => {
    w.speech.failNext(new Error('provider acme refused key sk-123'));
    const failed = await w.say(wav(2));
    w.speech.hangNext();
    const late = await w.say(wav(2));
    for (const res of [failed, late]) {
      expect(res.status).toBe(503);
      expect(JSON.stringify(res.body)).not.toMatch(/acme|sk-123|stack/);
    }
    expect([w.clips.length, gone()]).toEqual([2, true]);
  });

  it('needs the session and the key', async () => {
    expect((await w.say(wav(1), { token: null })).status).toBe(401);
    expect((await w.say(wav(1), { key: null })).status).toBe(422);
    expect(w.clips).toHaveLength(0);
  });

  it('TC-CUS04-016-S03: no log line holds the words or the sound', async () => {
    w.speech.says('my number is 9876543210');
    await w.say(wav(2));
    expect(w.lines.join()).not.toContain('9876543210');
    expect(JSON.stringify([w.log.entries, w.audit])).not.toContain('9876543210');
  });
});
