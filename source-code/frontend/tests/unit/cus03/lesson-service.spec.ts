/**
 * @file    lesson-service.spec.ts
 * @module  Frontend
 * @story   US-CUS03-009
 * @subtask ST-CUS03-009-FE-09
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the lesson client reads API-PRG-03 through the shared client with the lesson id (encoded) and the model id and language as query values, keeps only the fields of the contract, and refuses an answer that is not a lesson.
 */
import { ApiClient, ApiError, type FetchInit, type FetchLike, type FetchResponse } from '@/lib/api-client';
import { LessonClient, lessonPath } from '@/features/programme/services/lesson.service';
import { operation } from '../cus01/support/contract';

interface Call { url: string; init: FetchInit }
function fake(answers: Array<FetchResponse | Error>): { fetch: FetchLike; calls: Call[] } {
  const calls: Call[] = [];
  let i = 0;
  return { calls, fetch: async (url, init) => { calls.push({ url, init }); const a = answers[Math.min(i++, answers.length - 1)] as FetchResponse | Error; if (a instanceof Error) throw a; return a; } };
}
const ok = (data: unknown): FetchResponse => ({ status: 200, json: async () => ({ data }) });
const fail = (status: number, code: string): FetchResponse => ({ status, json: async () => ({ error: { code, message: 'Fixed text.' } }) });
const TIP = (index: number, extra: Record<string, unknown> = {}) => ({ index, kind: 'tip', heading: `Heading ${index}`, text: `Text ${index}`, usedLanguage: 'en', pictureAddress: `/media/p${index}.png`, pictureAlt: `Alt ${index}`, aiGenerated: index === 1, clipAddress: null, readAloud: true, state: 'not_started', ...extra });
const LESSON = (extra: Record<string, unknown> = {}) => ({ lessonId: 'l1', stageId: 's1', name: 'Safety tips', tipCount: 2, language: 'en', complete: false, rewardLink: null, tips: [TIP(1), TIP(2)], vehicle: null, ...extra });
const client = (f: ReturnType<typeof fake>): LessonClient => new LessonClient(new ApiClient({ fetch: f.fetch }));

describe('LessonClient.getLesson', () => {
  it('reads the address and method the contract lists for API-PRG-03', async () => {
    const op = operation('/api/customer/v1/programme/lessons/{lessonId}', 'get');
    expect(op?.['x-contract-id']).toBe('API-PRG-03');
    const f = fake([ok(LESSON())]);
    await client(f).getLesson('l1');
    expect(f.calls[0]!.url).toBe('/api/customer/v1/programme/lessons/l1');
    expect(f.calls[0]!.init.method).toBe('GET');
    expect(f.calls[0]!.init.credentials).toBe('include');
    expect(f.calls[0]!.init.body).toBeUndefined();
  });
  it('writes the lesson id once, encoded, so an id cannot change the address', () => {
    expect(lessonPath('a/b?x=1')).toBe('/api/customer/v1/programme/lessons/a%2Fb%3Fx%3D1');
  });
  it('sends the model id and the language as query values, and nothing when none is given', async () => {
    const f = fake([ok(LESSON()), ok(LESSON())]);
    await client(f).getLesson('l1', { modelId: 'm 1', language: 'hi' });
    await client(f).getLesson('l1');
    expect(f.calls[0]!.url).toBe('/api/customer/v1/programme/lessons/l1?modelId=m%201&language=hi');
    expect(f.calls[1]!.url).toBe('/api/customer/v1/programme/lessons/l1');
  });
  it('maps the answer: the tips with pictures, alternative texts, the AI flag, the clip and the read-aloud flag', async () => {
    const f = fake([ok(LESSON({ tips: [TIP(1, { clipAddress: '/media/c1.mp3', state: 'skipped' }), TIP(2)] }))]);
    const l = await client(f).getLesson('l1');
    expect(l.name).toBe('Safety tips');
    expect(l.tipCount).toBe(2);
    expect(l.tips[0]).toEqual({ index: 1, kind: 'tip', heading: 'Heading 1', text: 'Text 1', usedLanguage: 'en', pictureAddress: '/media/p1.png', pictureAlt: 'Alt 1', aiGenerated: true, clipAddress: '/media/c1.mp3', readAloud: true, state: 'skipped' });
    expect(l.tips[1]!.aiGenerated).toBe(false);
    expect(l.vehicle).toBeNull();
  });
  it('maps the vehicle part: the model, the picture id and the points; and the general flag with its reason', async () => {
    const vehicle = { general: false, reason: 'none', modelId: 'm1', name: 'City 100', pictureId: 'pic1', points: [{ id: 'p1', title: 'Front brake', note: 'Squeeze smoothly.' }] };
    const f = fake([ok(LESSON({ vehicle })), ok(LESSON({ vehicle: { general: true, reason: 'not-covered', modelId: null, points: [] } }))]);
    expect((await client(f).getLesson('l1')).vehicle).toEqual(vehicle);
    const g = (await client(f).getLesson('l1')).vehicle;
    expect(g).toEqual({ general: true, reason: 'not-covered', modelId: null, points: [] });
  });
  it('keeps only the fields the screens use: the choices and the explanation of other kinds of tip are dropped', async () => {
    const f = fake([ok(LESSON({ tips: [TIP(1, { choices: [{ choiceId: 'c1', label: 'A', result: 'ok' }], explanation: 'Because.' })] }))]);
    const l = await client(f).getLesson('l1');
    expect(Object.keys(l.tips[0]!)).not.toContain('choices');
    expect(Object.keys(l.tips[0]!)).not.toContain('explanation');
  });
  it('refuses an answer with a missing field, a field outside the list, a wrong kind or a state outside the list', async () => {
    const bad: unknown[] = [
      { ...LESSON(), tips: undefined },
      LESSON({ mobile: '9000000000' }),
      LESSON({ tipCount: '2' }),
      LESSON({ complete: 'no' }),
      LESSON({ tips: [TIP(1, { state: 'done' })] }),
      LESSON({ tips: [TIP(1, { owner: 'x' })] }),
      LESSON({ tips: [TIP(1, { aiGenerated: 'yes' })] }),
      LESSON({ vehicle: { general: false, modelId: 'm1', points: [], extra: 1 } }),
      LESSON({ vehicle: { general: false, modelId: 'm1', points: [{ id: 'p1', title: 'T' }] } }),
      'text',
      null,
    ];
    for (const data of bad) {
      const e = await client(fake([ok(data)])).getLesson('l1').catch((x: unknown) => x);
      expect([e instanceof ApiError, (e as ApiError).code]).toEqual([true, 'UNEXPECTED_ANSWER']);
    }
  });
  it('refuses an empty lesson id before any call is made', async () => {
    const f = fake([ok(LESSON())]);
    for (const id of ['', '  ']) {
      const e = await client(f).getLesson(id).catch((x: unknown) => x);
      expect([e instanceof ApiError, (e as ApiError).status]).toEqual([true, 422]);
    }
    expect(f.calls).toHaveLength(0);
  });
  it('throws the standard error for a locked stage (403), an unknown lesson (404) and bad input (422)', async () => {
    for (const status of [403, 404, 422]) {
      const e = await client(fake([fail(status, 'X')])).getLesson('l1').catch((x: unknown) => x);
      expect([e instanceof ApiError, (e as ApiError).status]).toEqual([true, status]);
    }
  });
});
