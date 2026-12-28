/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/chat-handoff.api.spec.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-015-IN-02
 * @story US-CUS04-015
 * @contract API-AST-03
 * @slice 15  @action new  @kind test
 */

import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { buildQuestionWorld } from './question-api.world.js';

type World = Awaited<ReturnType<typeof buildQuestionWorld>>;
let w: World;
beforeEach(async () => { w = await buildQuestionWorld(); });
afterEach(async () => { await w.app.close(); });

const good = { kind: 'approved', text: 'Keep a gap.', videoId: 'v1', fallback: false, label: null, checked: true, unanswered: false };

describe('the hand-off to the chat component', () => {
  it('TC-CUS04-015-E01: the chat gets the session customer, tenant, language and the tenant limits, nothing from the body', async () => {
    await w.ask({ text: 'brakes', language: 'hi', chipId: 'a1' });
    expect(w.chat.asked[0]).toEqual({ tenantId: 't1', customerId: 'c1', key: expect.any(String), text: 'brakes', language: 'hi', chipId: 'a1', limits: { maxChars: 300, maxSpeechSeconds: 30, fallbackOn: false } });
  });

  it('TC-CUS04-015-E05 and S01: an incomplete or unchecked answer is not shown', async () => {
    for (const bad of [{ kind: 'approved', text: 'x' }, { ...good, kind: 'model', checked: false, label: 'Agent response' }, null]) {
      w.chat.answers(bad);
      const res = await w.ask();
      expect(res.status).toBe(503);
      expect(JSON.stringify(res.body)).not.toContain('Keep a gap');
    }
    expect(w.log.entries).toHaveLength(0);
  });

  it('TC-CUS04-015-E07: a complaint or payment problem gets the tenant message, not an answer of the chat', async () => {
    w.chat.answers({ ...good, kind: 'person', videoId: null });
    expect((await w.ask()).body.data).toMatchObject({ kind: 'needs-a-person', messageKey: 'person_needed', videoAddress: null });
  });

  it('TC-CUS04-015-S02: a slow chat times out and a later question is served', async () => {
    w.chat.hangNext();
    expect((await w.ask()).status).toBe(503);
    expect((await w.ask()).status).toBe(200);
  });
});
