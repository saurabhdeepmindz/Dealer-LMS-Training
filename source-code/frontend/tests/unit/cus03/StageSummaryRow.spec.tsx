/**
 * @file    StageSummaryRow.spec.tsx
 * @module  Frontend
 * @story   US-CUS03-011
 * @subtask ST-CUS03-011-FE-03
 * @tc      supporting (US-CUS03-011)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: one stage row shows its number or tick, its name as text and its state in words, in both languages.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { StageSummaryRow } from '@/features/programme/components/StageSummaryRow';
import { stageTextHi } from '@/resources/hi/programme-stage';
import { LanguageStore } from '@/store/language.store';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };
const draw = (state: 'done' | 'open' | 'locked', l: 'en' | 'hi' = 'en', name = 'Education') => renderToStaticMarkup(<StageSummaryRow number={2} name={name} state={state} store={new LanguageStore(mem(), l)} />);

describe('StageSummaryRow', () => {
  it('shows a tick and Done for a finished stage', () => {
    expect(draw('done')).toContain('class="n ok"');
    expect(draw('done')).toContain('Done');
  });
  it('shows the number and Open now for the open stage, and Locked with a lock', () => {
    expect(draw('open')).toContain('>2</span>');
    expect(draw('open')).toContain('Open now');
    expect(draw('locked')).toContain('Locked');
    expect(draw('locked')).toContain('<rect');
  });
  it('is never a link and writes no style attribute', () => {
    for (const s of ['done', 'open', 'locked'] as const) expect(draw(s)).not.toMatch(/<a |href=|style=/);
  });
  it('draws the state in Hindi and a name with markup as text', () => {
    expect(draw('open', 'hi')).toContain(stageTextHi['stage.state.open']);
    expect(draw('open', 'en', '<b>x</b>')).not.toContain('<b>x</b>');
  });
});
