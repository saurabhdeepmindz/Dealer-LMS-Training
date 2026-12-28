/**
 * @file    suggested-question.controller.spec.ts
 * @module  Assistant
 * @story   US-CUS04-002
 * @subtask ST-CUS04-002-BE-01
 * @tc      TC-CUS04-002-C02, P01, P02, S02
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: API-AST-02 gives a signed-in customer a few questions at a time, refuses bad input by name and gives the standard body for any failure.
 */
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { buildAssistantWorld, question, QUESTIONS_PATH } from '../../../../../tests/api/assistant-api.world.js';
import type { AssistantWorld } from '../../../../../tests/api/assistant-api.world.js';
import { SuggestedQuestionResponseDto } from '../../dtos/assistant/suggested-question-response.dto.js';

const STANDARD = ['code', 'fields', 'message', 'requestId'];
let w: AssistantWorld;
let app: INestApplication;
beforeEach(async () => {
  w = await buildAssistantWorld();
  app = w.app;
  w.questions.seed('t1', Array.from({ length: 30 }, (_, i) => question(`a${i}`, i, i % 2 === 0 ? 'Helmet' : 'Brakes')));
});
afterEach(async () => app?.close());

describe('TC-CUS04-002-C02 and P01 the list', () => {
  it('answers {data, meta} with the questions after the first buttons, not cached', async () => {
    const res = await w.list();
    expect(res.status).toBe(200);
    expect(SuggestedQuestionResponseDto.matches(res.body)).toBe(true);
    expect([res.body.data.length, res.body.data[0].chipId, res.body.meta.total]).toEqual([20, 'a6', 24]);
    expect(String(res.headers['cache-control'])).toMatch(/no-store/);
  });

  it('pages with the cursor to the end', async () => {
    const res = await w.list('?cursor=20');
    expect([res.body.data.length, res.body.meta.nextCursor]).toEqual([4, null]);
  });

  it('refuses a page size above 100, a bad cursor, a long search and a field that is not listed', async () => {
    for (const [query, field] of [['?limit=101', 'limit'], ['?cursor=abc', 'cursor'], [`?search=${'a'.repeat(51)}`, 'search'], ['?tenantId=t2', 'tenantId']] as const) {
      const res = await w.list(query);
      expect([res.status, res.body.fields?.[0]?.field], query).toEqual([422, field]);
    }
  });

  it('refuses no session with 401 and no right with 403', async () => {
    expect((await w.list('', null)).status).toBe(401);
    expect((await w.list('', 'norights-token')).status).toBe(403);
  });
});

describe('TC-CUS04-002-P02 matching and related', () => {
  it('gives at most the number asked for, of the words typed or the topic', async () => {
    expect((await w.list('?search=question%20a1&limit=3')).body.data).toHaveLength(3);
    const related = await w.list('?topic=Brakes&limit=2');
    expect(related.body.data.map((q: { topic: string }) => q.topic)).toEqual(['Brakes', 'Brakes']);
  });

  it('gives an empty list, not an error, for no match', async () => {
    const res = await w.list('?search=zzz');
    expect([res.status, res.body.data]).toEqual([200, []]);
  });
});

describe('TC-CUS04-002-S02 any failure', () => {
  it('answers the standard body with no stack, provider name or path', async () => {
    w.questions.failNext(new Error('connect ECONNREFUSED postgres at C:/srv/app/repo.ts'));
    const res = await w.list();
    expect(res.status).toBe(500);
    expect(Object.keys(res.body).sort()).toEqual(STANDARD);
    expect(res.text).not.toMatch(/ECONNREFUSED|postgres|repo\.ts|stack/);
  });

  it('answers a wrong method the same way', async () => {
    const res = await request(app.getHttpServer()).delete(QUESTIONS_PATH).set('Authorization', 'Bearer kiosk-token');
    expect(res.status).toBe(404);
    expect(Object.keys(res.body).sort()).toEqual(STANDARD);
  });
});
