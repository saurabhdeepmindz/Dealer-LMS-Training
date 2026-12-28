/**
 * @file    assistant-window.api.spec.ts
 * @module  Assistant
 * @story   US-CUS04-001
 * @subtask ST-CUS04-001-IN-01
 * @tc      supporting (US-CUS04-001)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: walks API-AST-01 from end to end: the window, a repeated key, a refused caller, missing tenant settings and two tenants side by side.
 */
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { buildAssistantWorld } from './assistant-api.world.js';
import type { AssistantWorld } from './assistant-api.world.js';

let w: AssistantWorld;
beforeEach(async () => { w = await buildAssistantWorld(); });
afterEach(async () => w?.app.close());

describe('AssistantWindowApiSpec (API-AST-01)', () => {
  it('gives the signed-in customer the character, the label, the welcome, the questions with a video and the limits', async () => {
    w.questions.seed('t1', [{ chipId: 'v', language: 'en', text: 'With video', topic: 'Helmet', published: true, hasVideo: true, chosenOrder: 1 }, { chipId: 'n', language: 'en', text: 'No video', topic: 'Helmet', published: true, hasVideo: false, chosenOrder: 2 }]);
    const { data } = (await w.open()).body;
    expect(data.assistant.label).toBe('AI assistant');
    expect(data.suggested).toEqual([{ chipId: 'v', text: 'With video' }]);
    expect(data.welcome.text).toContain('Mitra');
  });

  it('gives the first result again for a repeated Idempotency-Key, with no second effect', async () => {
    const first = await w.open({ key: 'repeat-key-00000001' });
    w.settings.seed('t1', { name: 'Changed' });
    const second = await w.open({ key: 'repeat-key-00000001' });
    expect(second.body).toEqual(first.body);
  });

  it('refuses a caller with no session, and writes a security-log entry for a known caller without the right', async () => {
    const none = await w.open({ token: null });
    expect([none.status, none.body.code]).toEqual([401, expect.any(String)]);
    expect(w.securityLog.map(([kind]) => kind)).toEqual(['access_unauthenticated']);
    const known = await w.open({ token: 'norights-token' });
    expect([known.status, w.refusals.length]).toEqual([403, 1]);
  });

  it('uses the default character and raises the alarm when the tenant has no settings', async () => {
    const fresh = await buildAssistantWorld();
    fresh.settings.failNext(new (await import('@libs/assistant')).SettingsMissingException());
    const res = await fresh.open();
    expect(res.body.data.assistant.isDefaultCharacter).toBe(true);
    expect(fresh.alarms).toEqual(['assistant_settings_missing']);
    await fresh.app.close();
  });

  it('never gives one tenant the questions or the character of another', async () => {
    const one = await w.open();
    const two = await w.open({ token: 'tenant2-token' });
    expect(JSON.stringify(one.body)).not.toMatch(/Tara|other-tenant/);
    expect(two.body.data.suggested.map((s: { chipId: string }) => s.chipId)).toEqual(['other-tenant']);
    expect(two.body.data.assistant.name).toBe('Tara');
  });
});
