/**
 * @file    consent-choices.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-009
 * @subtask ST-CUS01-009-FE-03
 * @hf      HF-CUS-03-consent.html (cx-card tick rows; states main, hindi-text)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: three tick boxes from the notice: the learning record is ticked and locked, Messages and Improve the lessons can be
 * changed; a change is kept in the registration draft; the texts come from the server and are shown as text.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { ConsentChoices, toggleChoice } from '@/features/auth/components/ConsentChoices';
import { RegistrationDraftStore } from '@/store/registration-draft.store';
import { LanguageStore } from '@/store/language.store';

const memory = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) }; };
const CHOICES = [
  { key: 'learningRecord', required: true, label: 'My learning record', text: 'Keep my name and progress.' },
  { key: 'messages', required: false, label: 'Messages', text: 'Send me messages.' },
  { key: 'improveLessons', required: false, label: 'Improve the lessons', text: 'Use my answers.' },
];
const html = (props: Partial<Parameters<typeof ConsentChoices>[0]> = {}, lang: 'en' | 'hi' = 'en'): string =>
  renderToStaticMarkup(<ConsentChoices choices={CHOICES} values={{ messages: true, improveLessons: false }} store={new LanguageStore(memory(), lang)} draft={new RegistrationDraftStore(memory())} {...props} />);

describe('ConsentChoices markup', () => {
  it('draws three cards, each with its own tick box', () => {
    const out = html();
    expect(out.match(/class="cx-card"/g)).toHaveLength(3);
    expect(out.match(/type="checkbox"/g)).toHaveLength(3);
  });

  it('draws the learning record ticked and locked, with the note that it is needed', () => {
    const out = html();
    expect(out).toMatch(/<input type="checkbox"[^>]*name="learningRecord"[^>]*checked=""[^>]*disabled=""|<input type="checkbox"[^>]*disabled=""[^>]*checked=""/);
    expect(out).toContain('My learning record');
    expect(out).toContain('needed for the programme');
  });

  it('draws Messages ticked and Improve the lessons unticked by the values given', () => {
    const out = html();
    expect(out).toMatch(/name="messages"[^>]*checked=""/);
    expect(out).not.toMatch(/name="improveLessons"[^>]*checked=""/);
  });

  it('shows the texts of the server as plain text', () => {
    const out = html({ choices: [{ ...CHOICES[0]!, label: '<script>x</script>' }, CHOICES[1]!, CHOICES[2]!] });
    expect(out).not.toContain('<script>');
    expect(out).toContain('&lt;script&gt;');
  });

  it('draws only the three known choices, and draws a known choice that the server left out as nothing', () => {
    const out = html({ choices: [CHOICES[1]!, { key: 'other', required: false, label: 'Other', text: 't' }] });
    expect(out.match(/type="checkbox"/g)).toHaveLength(1);
    expect(out).not.toContain('Other');
  });

  it('shows the needed note in Hindi in Hindi', () => {
    expect(html({}, 'hi')).not.toContain('needed for the programme');
  });
});

describe('toggleChoice', () => {
  it('flips Messages, keeps it in the draft and tells the screen', () => {
    const draft = new RegistrationDraftStore(memory());
    const seen: unknown[] = [];
    const next = toggleChoice(draft, { messages: true, improveLessons: false }, 'messages', false, (v) => seen.push(v));
    expect(next).toEqual({ messages: false, improveLessons: false });
    expect(draft.read()?.messages).toBe(false);
    expect(seen).toEqual([{ messages: false, improveLessons: false }]);
  });

  it('flips Improve the lessons and keeps Messages as it was', () => {
    const draft = new RegistrationDraftStore(memory());
    const next = toggleChoice(draft, { messages: true, improveLessons: false }, 'improveLessons', true);
    expect(next).toEqual({ messages: true, improveLessons: true });
    expect(draft.read()?.improveLessons).toBe(true);
  });

  it('cannot untick the learning record, and a key that is not known changes nothing', () => {
    const draft = new RegistrationDraftStore(memory());
    const seen: unknown[] = [];
    const v = { messages: true, improveLessons: false };
    expect(toggleChoice(draft, v, 'learningRecord', false, (x) => seen.push(x))).toEqual(v);
    expect(toggleChoice(draft, v, 'other', true, (x) => seen.push(x))).toEqual(v);
    expect(seen).toEqual([]);
    expect(draft.read()).toBeUndefined();
  });

  it('reads a value that is not a boolean as unticked', () => {
    const draft = new RegistrationDraftStore(memory());
    expect(toggleChoice(draft, { messages: true, improveLessons: false }, 'messages', 'yes' as never)).toEqual({ messages: false, improveLessons: false });
  });
});
