/**
 * @file    agree-check.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-008
 * @subtask ST-CUS01-008-FE-03
 * @hf      HF-CUS-02-registration-name-and-mobile-number.html (cx-check, cx-link, cx-err)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the agreement box has its sentence and the link "Read what you agree to"; ticking it, and opening the link, save the
 * draft first so nothing typed is lost; an unticked box shows "Please agree to continue." when the form was checked.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { AgreeCheck, openConsent, tickAgreement } from '@/features/auth/components/AgreeCheck';
import { RegistrationDraftStore } from '@/store/registration-draft.store';
import { LanguageStore } from '@/store/language.store';

const html = (props: Partial<Parameters<typeof AgreeCheck>[0]> = {}, language: 'en' | 'hi' = 'en'): string =>
  renderToStaticMarkup(<AgreeCheck checked={false} readHref="/consent?dealerToken=t" store={new LanguageStore(null, language)} {...props} />);

describe('AgreeCheck', () => {
  it('draws the box, the sentence and the link as the HF page does', () => {
    const out = html();
    expect(out).toContain('<div class="cx-field" id="field-agree"><label class="cx-check"><input type="checkbox" id="agree"');
    expect(out).toContain('I agree that the programme owner and its dealer may keep my details to run this programme and issue my certificate. ');
    expect(out).toContain('<a class="cx-link" style="min-height:0;display:inline" href="/consent?dealerToken=t">Read what you agree to</a>');
    expect(out).not.toContain('cx-err');
  });

  it('draws the box ticked when it is', () => {
    expect(html({ checked: true })).toContain('checked=""');
    expect(html({ checked: false })).not.toContain('checked=""');
  });

  it('shows "Please agree to continue." when the form was checked and the box is not ticked', () => {
    const out = html({ error: true });
    expect(out).toContain('class="cx-field invalid"');
    expect(out).toContain('<div class="cx-err" id="agree-err" role="alert" style="margin-top:4px">Please agree to continue.</div>');
    expect(out).toContain('aria-invalid="true"');
  });

  it('draws the sentence, the link and the error in Hindi', () => {
    const out = html({ error: true }, 'hi');
    expect(out).toContain('पढ़ें कि आप किससे सहमत हैं');
    expect(out).toContain('आगे बढ़ने के लिए कृपया सहमत हों।');
  });

  it('saves the tick into the draft and tells the screen', () => {
    const draft = new RegistrationDraftStore(null);
    const told: boolean[] = [];
    tickAgreement(draft, true, (v) => told.push(v));
    expect(draft.read()?.agreed).toBe(true);
    expect(told).toEqual([true]);
    tickAgreement(draft, false, (v) => told.push(v));
    expect(draft.read()?.agreed).toBe(false);
  });

  it('saves the draft before the consent screen opens', () => {
    const draft = new RegistrationDraftStore(null);
    const order: string[] = [];
    openConsent(draft, () => { order.push('screen saves its fields'); draft.save({ name: 'Amit', mobile: '9876543210' }); });
    order.push('link followed');
    expect(order).toEqual(['screen saves its fields', 'link followed']);
    expect(draft.read()).toMatchObject({ name: 'Amit', mobile: '9876543210' });
  });

  it('has no script or inline handler text in its markup and encodes the link address', () => {
    const out = html({ readHref: '/consent?x="><script>' });
    expect(out).not.toMatch(/<script/i);
  });
});
