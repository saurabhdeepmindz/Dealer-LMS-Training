/**
 * @file    suggested-question.api.spec.ts
 * @module  Assistant
 * @story   US-CUS04-002
 * @subtask ST-CUS04-002-IN-01
 * @tc      supporting (US-CUS04-002)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: walks the window and the question list together: no repeated button, hundreds of questions a few at a time and two tenants side by side.
 */
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { buildAssistantWorld, question } from './assistant-api.world.js';
import type { AssistantWorld } from './assistant-api.world.js';

let w: AssistantWorld;
beforeEach(async () => {
  w = await buildAssistantWorld();
  w.questions.seed('t1', Array.from({ length: 400 }, (_, i) => question(`a${i}`, i)));
});
afterEach(async () => w?.app.close());

describe('SuggestedQuestionApiSpec (API-AST-02)', () => {
  it('lists the questions that are not already on the window buttons', async () => {
    const buttons = (await w.open()).body.data.suggested.map((s: { chipId: string }) => s.chipId);
    const more = (await w.list('?limit=100')).body.data.map((s: { chipId: string }) => s.chipId);
    expect(more.filter((id: string) => buttons.includes(id))).toEqual([]);
  });

  it('gives 400 questions a few at a time, each once', async () => {
    const seen: string[] = [];
    let cursor: string | null = '0';
    while (cursor !== null) {
      const { body } = await w.list(`?limit=100&cursor=${cursor}`);
      seen.push(...body.data.map((q: { chipId: string }) => q.chipId));
      cursor = body.meta.nextCursor;
    }
    expect([seen.length, new Set(seen).size]).toEqual([394, 394]);
  });

  it('never gives one tenant the questions of another', async () => {
    const other = await w.list('', 'tenant2-token');
    expect(other.body.data).toEqual([]);
    expect(JSON.stringify((await w.list('?search=other')).body)).not.toContain('other-tenant');
  });
});
