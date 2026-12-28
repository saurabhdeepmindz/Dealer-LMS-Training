/**
 * @file    assistant-window.controller.spec.ts
 * @module  Assistant
 * @story   US-CUS04-001
 * @subtask ST-CUS04-001-BE-01
 * @tc      TC-CUS04-001-C01, P01 to P06, S01, S03
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: API-AST-01 answers a signed-in customer as the design says, refuses every other caller with a security-log entry, and gives the standard body for any failure.
 */
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { buildAssistantWorld, WINDOW_PATH } from '../../../../../tests/api/assistant-api.world.js';
import type { AssistantWorld } from '../../../../../tests/api/assistant-api.world.js';
import { AssistantWindowResponseDto } from '../../dtos/assistant/assistant-window-response.dto.js';

const STANDARD = ['code', 'fields', 'message', 'requestId'];
let w: AssistantWorld;
let app: INestApplication;
beforeEach(async () => { w = await buildAssistantWorld(); app = w.app; });
afterEach(async () => app?.close());

describe('TC-CUS04-001-C01 the contract', () => {
  it('answers 200 {data} with exactly the fields of the design, not cached', async () => {
    const res = await w.open();
    expect(res.status).toBe(200);
    expect(Object.keys(res.body)).toEqual(['data']);
    expect(AssistantWindowResponseDto.matches(res.body.data)).toBe(true);
    expect(String(res.headers['cache-control'])).toMatch(/no-store/);
  });

  it('takes a call with no body at all', async () => {
    const res = await request(app.getHttpServer()).post(WINDOW_PATH).set('Authorization', 'Bearer kiosk-token').set('Idempotency-Key', 'no-body-key-000001');
    expect(res.status).toBe(200);
  });

  it('refuses a field that is not listed, another language and a bad or missing key, naming the field', async () => {
    for (const [options, field] of [[{ body: { tenantId: 't2' } }, 'tenantId'], [{ body: { language: 'fr' } }, 'language'], [{ key: null }, 'idempotencyKey'], [{ key: 'only-12-char' }, 'idempotencyKey']] as const) {
      const res = await w.open(options);
      expect([res.status, res.body.fields?.[0]?.field], field).toEqual([422, field]);
    }
  });

  it('refuses a key the platform cannot take at all with 400', async () => {
    const res = await w.open({ key: 'short' });
    expect([res.status, res.body.code]).toEqual([400, 'IDEMPOTENCY_KEY_INVALID']);
  });
});

describe('TC-CUS04-001-P01 to P06 the window', () => {
  it('P01 and P02: the name, the label, the welcome, the questions and the limits', async () => {
    const { data } = (await w.open()).body;
    expect(data.assistant).toEqual({ name: 'Mitra', pictureAddress: null, label: 'AI assistant', isDefaultCharacter: true });
    expect(data.welcome.language).toBe('en');
    expect(data.limits).toEqual({ maxChars: 300, maxSpeechSeconds: 30, voiceMinutes: 10, fallbackOn: false });
  });

  it('P03, P05 and P06: a swapped character changes only the character', async () => {
    const before = (await w.open()).body.data;
    w.settings.seed('t1', { name: 'Asha', pictureAddress: '/a.png' });
    const after = (await w.open()).body.data;
    expect(after.assistant).toMatchObject({ name: 'Asha', isDefaultCharacter: false, label: 'AI assistant' });
    expect([after.suggested, after.limits, after.moreCount]).toEqual([before.suggested, before.limits, before.moreCount]);
  });

  it('P04: the tenant number of buttons and how many more there are', async () => {
    w.settings.seed('t1', { suggestedButtons: 3 });
    const { data } = (await w.open()).body;
    expect([data.suggested.length, data.suggestedButtons, data.moreCount]).toEqual([3, 3, 5]);
  });
});

describe('TC-CUS04-001-S01 a caller with no customer session', () => {
  it('is refused 401 with no session, an expired one and a changed token, and 403 without the right', async () => {
    for (const [token, status] of [[null, 401], ['expired-token', 401], ['kiosk-tokenx', 401], ['norights-token', 403]] as const) {
      const res = await w.open({ token });
      expect(res.status, String(token)).toBe(status);
      expect(Object.keys(res.body).sort()).toEqual(STANDARD);
      expect(res.body.data).toBeUndefined();
    }
    // Platform rule (S03 decision 64, S09 decision 12): a 401 writes no entry because nobody is known; the 403 writes one.
    expect(w.refusals.length).toBe(1);
  });
});

describe('TC-CUS04-001-S03 any failure', () => {
  it('answers the standard body with no stack, provider name or path', async () => {
    w.questions.failNext(new Error('connect ECONNREFUSED postgres at C:/srv/app/repo.ts'));
    const res = await w.open();
    expect(res.status).toBe(500);
    expect(Object.keys(res.body).sort()).toEqual(STANDARD);
    expect(res.text).not.toMatch(/ECONNREFUSED|postgres|repo\.ts|stack|at /);
  });

  it('answers an unknown route and a wrong method the same way', async () => {
    for (const path of ['/api/customer/v1/assistant/nothing', WINDOW_PATH]) {
      const res = await request(app.getHttpServer()).get(path).set('Authorization', 'Bearer kiosk-token');
      expect(res.status).toBe(404);
      expect(Object.keys(res.body).sort()).toEqual(STANDARD);
    }
  });
});
