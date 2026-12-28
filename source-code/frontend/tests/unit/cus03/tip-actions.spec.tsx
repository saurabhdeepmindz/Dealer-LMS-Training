/**
 * @file    tip-actions.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-009
 * @subtask ST-CUS03-009-FE-05
 * @tc      TC-CUS03-009-S03
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the Continue and Skip buttons of a tip. A double tap on Continue (or a Skip tapped while a save is on its way) saves one tip and moves one tip only: the buttons are shut after the first tap until the answer arrives, and a failed action opens them again. The primary button reads Continue, or Finish on the last tip; English and Hindi, as the HF page draws them.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { TapGuard, TipActions, type TipActionsProps } from '@/features/programme/components/TipActions';
import { TipSaver } from '@/features/programme/hooks/useSaveTip';
import type { SaveOutcome } from '@/features/programme/services/progress.service';
import { LanguageStore } from '@/store/language.store';
import { classNames, hfView, textLines } from '../cus01/support/hf';

const FILE = 'HF-CUS-06-lesson-tip-awareness.html';
const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const lang = (l: 'en' | 'hi') => new LanguageStore(mem(), l);
const noop = async (): Promise<void> => undefined;
const draw = (p: Partial<TipActionsProps> = {}, l: 'en' | 'hi' = 'en'): string => renderToStaticMarkup(<TipActions onContinue={noop} onSkip={noop} store={lang(l)} {...p} />);
const later = <T,>(): { promise: Promise<T>; resolve: (v: T) => void; reject: (e: unknown) => void } => { let resolve!: (v: T) => void; let reject!: (e: unknown) => void; const promise = new Promise<T>((a, b) => { resolve = a; reject = b; }); return { promise, resolve, reject }; };

describe('TC-CUS03-009-S03 TapGuard (A04): a double tap saves one tip and moves one tip only', () => {
  it('runs the action once for two taps that come before the answer, and again for a tap after the answer', async () => {
    const wait = later<void>();
    const action = vi.fn(() => wait.promise);
    const guard = new TapGuard();
    const first = guard.run(action);
    const second = guard.run(action);
    expect(guard.busy).toBe(true);
    wait.resolve();
    await Promise.all([first, second]);
    expect(action).toHaveBeenCalledTimes(1);
    expect(guard.busy).toBe(false);
    await guard.run(action);
    expect(action).toHaveBeenCalledTimes(2);
  });
  it('ignores Skip while Continue is on its way, and Continue while Skip is on its way', async () => {
    const wait = later<void>();
    const cont = vi.fn(() => wait.promise);
    const skip = vi.fn(async () => undefined);
    const guard = new TapGuard();
    const a = guard.run(cont);
    await guard.run(skip);
    expect(skip).not.toHaveBeenCalled();
    wait.resolve();
    await a;
    await guard.run(skip);
    expect(skip).toHaveBeenCalledTimes(1);
  });
  it('opens again after an action that failed, and gives the failure to the caller', async () => {
    const guard = new TapGuard();
    await expect(guard.run(async () => { throw new Error('save failed'); })).rejects.toThrow('save failed');
    expect(guard.busy).toBe(false);
    const again = vi.fn(async () => undefined);
    await guard.run(again);
    expect(again).toHaveBeenCalledTimes(1);
  });
  it('sends one save and moves one tip when a double tap goes through the guard and the saver together', async () => {
    const wait = later<SaveOutcome>();
    const api = { save: vi.fn(() => wait.promise) };
    const saver = new TipSaver(api);
    let moves = 0;
    const guard = new TapGuard();
    const onContinue = async (): Promise<void> => { await saver.save('l1', 1, 'seen'); moves += 1; };
    const taps = [guard.run(onContinue), guard.run(onContinue)];
    wait.resolve({ kind: 'saved', answer: { lessonId: 'l1', state: 'seen', tipIndex: 1, savedAt: '2026-12-28T10:00:00Z', stageState: 'open' } });
    await Promise.all(taps);
    expect(api.save).toHaveBeenCalledTimes(1);
    expect(moves).toBe(1);
  });
  it('shuts both buttons while a save is on its way (the buttons carry the disabled attribute)', () => {
    const html = draw({ pending: true });
    expect([...html.matchAll(/<button[^>]*disabled/g)]).toHaveLength(2);
    expect([...draw().matchAll(/<button[^>]*disabled/g)]).toHaveLength(0);
  });
});

describe('TipActions (HF-CUS-06 main)', () => {
  it('draws the primary button Continue and the secondary button Skip with the classes of the HF page', () => {
    const html = draw();
    const hf = new Set(classNames(hfView(FILE, 'main')));
    for (const c of ['cx-btn', 'sec']) expect([c, hf.has(c) && classNames(html).includes(c)]).toEqual([c, true]);
    expect(html).toContain('<button type="button" class="cx-btn">Continue</button>');
    expect(html).toContain('<button type="button" class="cx-btn sec">Skip</button>');
    expect(textLines(hfView(FILE, 'main'))).toEqual(expect.arrayContaining(['Continue', 'Skip']));
  });
  it('reads Finish on the last tip', () => {
    const html = draw({ last: true });
    expect(html).toContain('>Finish<');
    expect(html).not.toContain('>Continue<');
  });
  it('writes the buttons in Hindi, as the HF Hindi page does', () => {
    const html = draw({}, 'hi');
    expect(html).toContain('>जारी रखें<');
    expect(html).toContain('>छोड़ें<');
    expect(textLines(hfView(FILE, 'hindi-text'))).toEqual(expect.arrayContaining(['जारी रखें', 'छोड़ें']));
    expect(draw({ last: true }, 'hi')).toContain('>पूरा करें<');
  });
});
