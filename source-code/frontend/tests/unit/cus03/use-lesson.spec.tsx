/**
 * @file    use-lesson.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-009
 * @subtask ST-CUS03-009-FE-07
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the lesson read (API-PRG-03, through LessonClient) has a loading, a success and an error state, gives a refused lesson (a locked stage, an unknown or a wrongly written id) as a refusal and not as an error, sends a lost session to the session-expired handler, can be read again and keeps nothing after the screen is left.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { ApiError } from '@/lib/api-client';
import type { LessonView } from '@/features/programme/services/lesson.service';
import { lessonLoader, lessonReadKey, useLesson, type LessonRead } from '@/features/programme/hooks/useLesson';
import { keyText, programmeKeys } from '@/features/programme/hooks/programme.keys';

const LESSON: LessonView = { lessonId: 'l1', stageId: 's1', name: 'Safety tips', tipCount: 1, language: 'en', complete: false, rewardLink: null, vehicle: null, tips: [{ index: 1, kind: 'tip', heading: 'H', text: 'T', usedLanguage: 'en', pictureAddress: null, pictureAlt: null, aiGenerated: false, clipAddress: null, readAloud: true, state: 'not_started' }] };

describe('lessonLoader', () => {
  it('reads the lesson through LessonClient with the id, the model and the language, and gives loading then ready', async () => {
    const getLesson = vi.fn(async () => LESSON);
    const l = lessonLoader({ getLesson }, { lessonId: 'l1', modelId: 'm1', language: 'hi' }, () => undefined);
    expect(l.snapshot()).toEqual({ status: 'loading' });
    await l.load();
    expect(getLesson).toHaveBeenCalledWith('l1', { modelId: 'm1', language: 'hi' });
    expect(l.snapshot()).toEqual({ status: 'ready', data: { kind: 'lesson', lesson: LESSON } });
  });
  it('has the key of the lesson read, with the model, and a different key for another model or language', () => {
    const l = lessonLoader({ getLesson: async () => LESSON }, { lessonId: 'l1', modelId: 'm1' });
    expect(l.key).toBe(keyText(programmeKeys.lesson('l1', 'm1')));
    expect(lessonReadKey({ lessonId: 'l1', modelId: 'm1' })).not.toBe(lessonReadKey({ lessonId: 'l1', modelId: 'm2' }));
    expect(lessonReadKey({ lessonId: 'l1', language: 'en' })).not.toBe(lessonReadKey({ lessonId: 'l1', language: 'hi' }));
    expect(lessonReadKey({ lessonId: 'l1' })).toBe(lessonReadKey({ lessonId: 'l1' }));
  });
  it('gives a locked stage (403), an unknown lesson (404) and a badly written id (422) as a refusal, not as an error, and not as a lost session', async () => {
    for (const status of [403, 404, 422]) {
      const onLost = vi.fn();
      const l = lessonLoader({ getLesson: async () => { throw new ApiError(status, 'X', 'x'); } }, { lessonId: 'l1' }, onLost);
      await l.load();
      expect(l.snapshot()).toEqual({ status: 'ready', data: { kind: 'refused' } });
      expect(onLost).not.toHaveBeenCalled();
    }
  });
  it('gives the error state for a failed read, and sends a 401 to the session-expired handler', async () => {
    const onLost = vi.fn();
    const l = lessonLoader({ getLesson: async () => { throw new ApiError(401, 'SESSION_EXPIRED', 'x'); } }, { lessonId: 'l1' }, onLost);
    await l.load();
    expect(l.snapshot().status).toBe('error');
    expect(onLost).toHaveBeenCalledTimes(1);
    const other = lessonLoader({ getLesson: async () => { throw new ApiError(500, 'INTERNAL', 'x'); } }, { lessonId: 'l1' }, onLost);
    await other.load();
    expect(other.snapshot().status).toBe('error');
    expect(onLost).toHaveBeenCalledTimes(1);
  });
  it('reads again on reload and keeps nothing after clear', async () => {
    const getLesson = vi.fn(async () => LESSON);
    const l = lessonLoader({ getLesson }, { lessonId: 'l1' }, () => undefined);
    await l.load(); await l.reload();
    expect(getLesson).toHaveBeenCalledTimes(2);
    l.clear();
    expect(l.snapshot()).toEqual({ status: 'loading' });
  });
});

describe('useLesson', () => {
  it('draws loading first, then the lesson once the loader has read', async () => {
    const l = lessonLoader({ getLesson: async () => LESSON }, { lessonId: 'l1' }, () => undefined);
    function Probe() { const r = useLesson({ lessonId: 'l1' }, l); return <p data-s={r.status} data-refused={String(r.refused)}>{r.lesson?.name}</p>; }
    expect(renderToStaticMarkup(<Probe />)).toContain('data-s="loading"');
    await l.load();
    const html = renderToStaticMarkup(<Probe />);
    expect(html).toContain('data-s="ready"');
    expect(html).toContain('data-refused="false"');
    expect(html).toContain('>Safety tips<');
  });
  it('tells the page that the lesson was refused and gives no lesson', async () => {
    const l = lessonLoader({ getLesson: async () => { throw new ApiError(403, 'X', 'x'); } }, { lessonId: 'l1' }, () => undefined);
    await l.load();
    function Probe() { const r = useLesson({ lessonId: 'l1' }, l); return <p data-refused={String(r.refused)}>{r.lesson === undefined ? 'none' : 'some'}</p>; }
    const html = renderToStaticMarkup(<Probe />);
    expect(html).toContain('data-refused="true"');
    expect(html).toContain('>none<');
  });
  it('has a type for the two kinds of answer', () => {
    const a: LessonRead = { kind: 'refused' };
    expect(a.kind).toBe('refused');
  });
});
