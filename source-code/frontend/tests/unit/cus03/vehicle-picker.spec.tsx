/**
 * @file    vehicle-picker.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-010
 * @subtask ST-CUS03-010-FE-02
 * @tc      TC-CUS03-010-S01
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the vehicle picker, as the HF page draws it: the heading line with the model and the counter, the chooser 'Which vehicle do you ride?' with the covered models first and 'Another model' last, the model the customer has now marked. A model the server refuses keeps the earlier choice, shows the fixed message and saves nothing.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { ApiClient, ApiError, type FetchInit, type FetchLike, type FetchResponse } from '@/lib/api-client';
import { LessonClient } from '@/features/programme/services/lesson.service';
import { ReadLoader } from '@/features/programme/hooks/useProgramme';
import type { VehicleModelPage } from '@/features/programme/services/vehicle-model.service';
import { TipProgressBar } from '@/features/programme/components/TipProgressBar';
import { VehiclePicker, applyPick, orderModels, type PickState, type VehiclePickerProps } from '@/features/programme/components/VehiclePicker';
import { LanguageStore } from '@/store/language.store';
import { classNames, hfView, textLines } from '../cus01/support/hf';

const FILE = 'HF-CUS-07-lesson-tip-education-know-your-bike.html';
const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const lang = (l: 'en' | 'hi') => new LanguageStore(mem(), l);
const PAGE: VehicleModelPage = { models: [{ modelId: 'm3', name: 'Trail 200', covered: false }, { modelId: 'm1', name: 'City 100', covered: true }, { modelId: 'm2', name: 'Road 125', covered: true }], nextCursor: null };
const loaded = async (page: VehicleModelPage = PAGE): Promise<ReadLoader<VehicleModelPage>> => { const l = new ReadLoader<VehicleModelPage>(async () => page, () => undefined); await l.load(); return l; };
async function draw(p: Partial<VehiclePickerProps> = {}, l: 'en' | 'hi' = 'en'): Promise<string> {
  return renderToStaticMarkup(<VehiclePicker counter="Tip 1 of 4" selectedId="m1" selectedName="City 100" check={async () => undefined} loader={await loaded()} initialOpen store={lang(l)} {...p} />);
}

describe('VehiclePicker (HF-CUS-07 main)', () => {
  it('draws the heading line with the model and the counter, with the classes of the HF page', async () => {
    const html = await draw({ initialOpen: false });
    const hf = new Set(classNames(hfView(FILE, 'main')));
    for (const c of ['cx-hd', 'cx-link', 'mdl']) expect([c, hf.has(c) && classNames(html).includes(c)]).toEqual([c, true]);
    expect(html).toContain('<span class="mdl">City 100</span>');
    expect(html).toContain('<span>Tip 1 of 4</span>');
    expect(html).not.toContain('Which vehicle do you ride?');
  });
  it('opens the chooser with the question, the covered models first and Another model last, as the HF page does', async () => {
    const html = await draw();
    const hfText = textLines(hfView(FILE, 'main'));
    expect(hfText).toContain('Which vehicle do you ride?');
    expect(hfText).toContain('Another model');
    expect(html).toContain('Which vehicle do you ride?');
    const order = [...html.matchAll(/<button type="button" role="radio"[^>]*>(?:<span class="r"><\/span>)?([^<]+)<\/button>/g)].map((m) => m[1]);
    expect(order).toEqual(['City 100', 'Road 125', 'Trail 200', 'Another model']);
    for (const c of ['cx-card', 'sel', 'cx-opt']) expect([c, classNames(html).includes(c)]).toEqual([c, true]);
  });
  it('orders the models: covered first, the order of the server kept inside each group', () => {
    expect(orderModels(PAGE.models).map((m) => m.modelId)).toEqual(['m1', 'm2', 'm3']);
  });
  it('marks the model the customer has now as chosen, and Another model when no model is chosen', async () => {
    expect(await draw()).toMatch(/class="cx-opt on" aria-checked="true"[^>]*><span class="r"><\/span>City 100/);
    const none = await draw({ selectedId: null, selectedName: 'Another model' });
    expect(none).toMatch(/class="cx-opt on" aria-checked="true"[^>]*><span class="r"><\/span>Another model/);
  });
  it('asks to choose a vehicle when there is no name to show', async () => {
    expect(await draw({ selectedId: null, selectedName: null, initialOpen: false })).toContain('Choose your vehicle');
  });
  it('has no field to type a model id: only the models of the list can be chosen', async () => {
    expect(await draw()).not.toContain('<input');
  });
  it('writes the picker in Hindi', async () => {
    const html = await draw({ counter: 'सुझाव 1 / 4' }, 'hi');
    expect(html).toContain('आप कौन सा वाहन चलाते हैं?');
    expect(html).toContain('कोई और मॉडल');
  });
  it('shows a note while the list loads and a note with a retry when it failed', async () => {
    const loading = new ReadLoader<VehicleModelPage>(async () => PAGE, () => undefined);
    expect(await draw({ loader: loading })).toContain('Loading the models');
    const broken = new ReadLoader<VehicleModelPage>(async () => { throw new ApiError(500, 'X', 'x'); }, () => undefined);
    await broken.load();
    const html = await draw({ loader: broken });
    expect(html).toContain('We could not load the models. Please try again.');
    expect(html).toContain('>Try again<');
  });
  it('draws the bar of a tip without its heading line when the picker draws the heading', () => {
    const html = renderToStaticMarkup(<TipProgressBar current={1} states={['todo', 'todo']} showHeading={false} store={lang('en')} />);
    expect(html).not.toContain('cx-hd');
    expect(html).toContain('cx-seg');
  });
});

describe('TC-CUS03-010-S01 VehiclePicker (A03): a model the server refuses keeps the earlier choice and saves nothing', () => {
  const START: PickState = { selected: 'm1', open: true, message: false };
  it('keeps the earlier choice, keeps the chooser open and shows the message when the check refuses the model (422)', async () => {
    const end = await applyPick(START, 'evil', async () => { throw new ApiError(422, 'VALIDATION_FAILED', 'detail of the server'); });
    expect(end).toEqual({ selected: 'm1', open: true, message: true });
  });
  it('keeps the earlier choice for any other failure too (a refusal 403 or 404, a lost network)', async () => {
    for (const e of [new ApiError(403, 'X', 'x'), new ApiError(404, 'X', 'x'), new ApiError(0, 'NETWORK_ERROR', 'x')]) {
      expect((await applyPick(START, 'm2', async () => { throw e; })).selected).toBe('m1');
    }
  });
  it('takes the model, closes the chooser and drops the message when the check accepts it', async () => {
    const end = await applyPick({ selected: 'm1', open: true, message: true }, 'm2', async () => undefined);
    expect(end).toEqual({ selected: 'm2', open: false, message: false });
    expect((await applyPick(START, null, async () => undefined)).selected).toBeNull();
  });
  it('shows the fixed message, not the text the server sent', async () => {
    const html = await draw({ initialMessage: true });
    expect(html).toContain('We could not use that model. Your earlier choice is kept.');
    expect(html).toContain('role="alert"');
    expect(html).not.toContain('detail of the server');
  });
  it('sends only reads while a model is checked: a refused model id saves nothing', async () => {
    const calls: Array<{ url: string; init: FetchInit }> = [];
    const fetch: FetchLike = async (url, init): Promise<FetchResponse> => { calls.push({ url, init }); return { status: 422, json: async () => ({ error: { code: 'VALIDATION_FAILED', message: 'detail of the server' } }) }; };
    const lessons = new LessonClient(new ApiClient({ fetch }));
    const end = await applyPick(START, 'not-in-the-list', async (id) => { await lessons.getLesson('l1', id === null ? {} : { modelId: id }); });
    expect(end.selected).toBe('m1');
    expect(end.message).toBe(true);
    expect(calls).toHaveLength(1);
    expect(calls[0]!.init.method).toBe('GET');
    expect(calls[0]!.url).toContain('modelId=not-in-the-list');
    expect(calls.every((c) => c.init.method === 'GET')).toBe(true);
  });
});
