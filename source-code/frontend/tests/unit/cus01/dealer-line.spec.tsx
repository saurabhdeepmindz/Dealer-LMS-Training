/**
 * @file    dealer-line.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-007
 * @subtask ST-CUS01-007-FE-03
 * @hf      HF-CUS-02-registration-name-and-mobile-number.html (dealer line), HF-CUS-01-welcome.html (kiosk with a dealer name)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the line "You are at <dealer> (from the QR code)" shows the dealer name from the QR entry as bold plain text; it is
 * read-only (no input), in the chosen language.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { DealerLine } from '@/features/auth/components/DealerLine';
import { LanguageStore } from '@/store/language.store';

describe('DealerLine', () => {
  it('draws the registration line as the HF page does, with the name in bold', () => {
    const out = renderToStaticMarkup(<DealerLine name="Singh Motors, Jaipur" store={new LanguageStore()} />);
    expect(out).toMatch(/^<div class="cx-alert" data-s="plain" role="status"><svg .*<\/svg><div>You are at <strong><span>Singh Motors, Jaipur<\/span><\/strong> \(from the QR code\)<\/div><\/div>$/);
  });

  it('draws the kiosk line of the welcome screen as an information box', () => {
    const out = renderToStaticMarkup(<DealerLine name="Singh Motors, Jaipur" variant="kiosk" store={new LanguageStore()} />);
    expect(out).toContain('class="cx-alert info"');
    expect(out).toContain('(from the QR code on the kiosk). Your certificate stays with the programme, not the dealer.');
  });

  it('draws the line in Hindi', () => {
    const out = renderToStaticMarkup(<DealerLine name="Singh Motors" store={new LanguageStore(null, 'hi')} />);
    expect(out).toContain('आप <strong><span>Singh Motors</span></strong> पर हैं (क्यूआर कोड से)');
  });

  it('is not an input: the dealer cannot be changed on the screen', () => {
    const out = renderToStaticMarkup(<DealerLine name="Singh Motors" store={new LanguageStore()} />);
    expect(out).not.toMatch(/<(input|select|textarea|button|a )/);
  });

  it('shows a dealer name with markup or script as plain text', () => {
    const out = renderToStaticMarkup(<DealerLine name={'<img src=x onerror=alert(1)>'} store={new LanguageStore()} />);
    expect(out).not.toContain('<img');
    expect(out).toContain('&lt;img');
  });

  it('draws nothing for an empty name', () => {
    expect(renderToStaticMarkup(<DealerLine name="" store={new LanguageStore()} />)).toBe('');
  });
});
