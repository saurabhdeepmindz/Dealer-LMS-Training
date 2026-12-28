/**
 * @file    next-step-action.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-008
 * @subtask ST-CUS03-008-FE-06
 * @tc      supporting (no case id of its own)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the primary button names the next step and links to the address worked out from the server answer; when every stage is done the certificate button and "Take the quiz again" show; English and Hindi; the markup of the HF page.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { NextStepAction } from '@/features/programme/components/NextStepAction';
import type { NextStepView } from '@/features/programme/types/programme.types';
import { LanguageStore } from '@/store/language.store';
import { homeTextHi } from '@/resources/hi/programme-home';
import { hfView } from '../cus01/support/hf';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const store = (l: 'en' | 'hi') => new LanguageStore(mem(), l);
const draw = (next: NextStepView, l: 'en' | 'hi' = 'en') => renderToStaticMarkup(<NextStepAction next={next} store={store(l)} />);

describe('NextStepAction', () => {
  it('a continue button names the lesson and links to the address it was given', () => {
    const out = draw({ kind: 'lesson', mode: 'continue', href: '/learn/s1/l2', lessonName: 'Safety tips' });
    expect(out).toBe('<a class="cx-btn" href="/learn/s1/l2">Continue: Safety tips</a>');
    expect(hfView('HF-CUS-05-home-the-three-stages.html', 'main')).toContain('>Continue: Safety tips</a>');
  });
  it('a start button says Start and the lesson name, as the first-visit page does', () => {
    expect(draw({ kind: 'lesson', mode: 'start', href: '/learn/s1/l1', lessonName: 'Safety tips' })).toBe('<a class="cx-btn" href="/learn/s1/l1">Start: Safety tips</a>');
    expect(hfView('HF-CUS-05-home-the-three-stages.html', 'first-visit')).toContain('Start: Safety tips</a>');
  });
  it('a stage button names the stage when no lesson is known', () => {
    expect(draw({ kind: 'stage', href: '/learn/s2/p1', stageName: 'Education' })).toBe('<a class="cx-btn" href="/learn/s2/p1">Open Education</a>');
  });
  it('when every stage is done it shows the certificate button and Take the quiz again, as the HF page does', () => {
    const out = draw({ kind: 'finished', certificateHref: '/certificate', quizHref: '/assessment' });
    expect(out).toContain('<a class="cx-btn" href="/certificate">See my certificate</a>');
    expect(out).toContain('<a class="cx-btn sec" href="/assessment">Take the quiz again</a>');
    const hf = hfView('HF-CUS-05-home-the-three-stages.html', 'all-stages-done');
    expect(hf).toContain('class="cx-btn sec" href="HF-CUS-11-assessment-introduction.html" >Take the quiz again</a>');
    expect(out.indexOf('See my certificate')).toBeLessThan(out.indexOf('Take the quiz again'));
  });
  it('shows nothing when there is no next step', () => {
    expect(draw({ kind: 'none' })).toBe('');
  });
  it('shows the lesson name as text: markup in it stays characters', () => {
    const out = draw({ kind: 'lesson', mode: 'continue', href: '/learn/s1/l2', lessonName: '<b onclick=1>x</b>' });
    expect(out).not.toContain('<b ');
    expect(out).toContain('&lt;b');
  });
  it('draws the buttons in Hindi from the Hindi file', () => {
    expect(draw({ kind: 'lesson', mode: 'continue', href: '/learn/s1/l2', lessonName: 'X' }, 'hi')).toContain(homeTextHi['home.next.continue']!.replace('{lesson}', 'X'));
    const done = draw({ kind: 'finished', certificateHref: '/certificate', quizHref: '/assessment' }, 'hi');
    expect(done).toContain(homeTextHi['home.next.certificate']);
    expect(done).toContain(homeTextHi['home.next.quizAgain']);
  });
  it('writes no address of its own: every href is the one it was given', () => {
    const out = draw({ kind: 'finished', certificateHref: '/c1', quizHref: '/q1' });
    expect([...out.matchAll(/href="([^"]*)"/g)].map((m) => m[1])).toEqual(['/c1', '/q1']);
  });
});
