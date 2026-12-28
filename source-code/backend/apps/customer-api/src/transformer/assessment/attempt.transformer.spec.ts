/**
 * @file    attempt.transformer.spec.ts
 * @module  CustomerApi
 * @story   US-CUS06-002
 * @subtask ST-CUS06-002-BE-04
 * @tc      TC-CUS06-002-S03 (text, picture and options only; never the right answer, the reason or a score)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: AttemptTransformer builds each question of an attempt as its number, text, picture address and options with their position only. The shape has no field for the right option, the reason or a score, so none can be added by accident.
 */
import { describe, expect, it } from 'vitest';
import { AttemptTransformer } from './attempt.transformer.js';

const q = (n: number, over: Record<string, unknown> = {}) => ({ number: n, questionId: `q-${n}`, version: 2, lessonId: 'l-1', text: `Text ${n}`, options: ['a', 'b', 'c'] as [string, string, string], pictureId: null, ...over });
const started = { attemptId: 'a1', questions: [q(1), q(2, { pictureId: 'pic-2' })] };

describe('AttemptTransformer.toStartView', () => {
  it('gives the attempt id and each question with its number, text, options and picture address', () => {
    const out = new AttemptTransformer().toStartView(started, { 'pic-2': 'https://files.example.test/pic-2?for=c1&ttl=300' });
    expect(out.data.attemptId).toBe('a1');
    expect(out.data.questions[0]).toEqual({ number: 1, questionId: 'q-1', text: 'Text 1', pictureAddress: null, options: [{ position: 1, text: 'a' }, { position: 2, text: 'b' }, { position: 3, text: 'c' }] });
    expect(out.data.questions[1]?.pictureAddress).toBe('https://files.example.test/pic-2?for=c1&ttl=300');
  });

  it('S03: has no field for the right option, the reason, a score, the lesson or the version, even if the input carries them', () => {
    const dirty = { attemptId: 'a1', questions: [q(1, { rightOption: 2, reason: 'because', score: 9, tenant_id: 't9' })] } as never;
    const out = JSON.stringify(new AttemptTransformer().toStartView(dirty, {}));
    expect(out).not.toMatch(/rightOption|reason|score|l-1|t9|version/);
  });

  it('refuses a question with a picture but no address, and a malformed attempt', () => {
    const t = new AttemptTransformer();
    expect(() => t.toStartView(started, {})).toThrow(/AttemptTransformer/);
    for (const bad of [null, {}, { attemptId: '', questions: [] }, { attemptId: 'a1', questions: [q(1, { options: ['a', 'b'] })] }, { attemptId: 'a1', questions: [q(1, { text: '' })] }]) {
      expect(() => t.toStartView(bad as never, {}), JSON.stringify(bad)).toThrow(/AttemptTransformer/);
    }
  });
});

describe('AttemptTransformer.toAttemptView', () => {
  it('adds the customer own chosen option (1 to 3, or null for a skip or none) and nothing else', () => {
    const out = new AttemptTransformer().toAttemptView({ attemptId: 'a1', questions: [{ ...q(1), chosen: 2 }, { ...q(2), chosen: null }] } as never, {});
    expect(out.data.questions.map((x) => x.chosen)).toEqual([2, null]);
    expect(JSON.stringify(out)).not.toMatch(/rightOption|reason|score/);
  });

  it('refuses a chosen option outside 1 to 3', () => {
    expect(() => new AttemptTransformer().toAttemptView({ attemptId: 'a1', questions: [{ ...q(1), chosen: 4 }] } as never, {})).toThrow(/AttemptTransformer/);
  });
});
