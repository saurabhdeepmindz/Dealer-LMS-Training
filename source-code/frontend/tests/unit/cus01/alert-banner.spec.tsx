/**
 * @file    alert-banner.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-007
 * @subtask ST-CUS01-007-FE-20
 * @hf      HF-CUS-02-registration-name-and-mobile-number.html (cx-alert warn, err, info; neutral variant)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a message box with a kind (info, warning, error, plain), an optional bold title and a text; its role follows the
 * kind; its text is always plain text; it can carry action buttons under it.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { AlertBanner } from '@/components/ui/AlertBanner';

const html = (el: React.ReactElement): string => renderToStaticMarkup(el);

describe('AlertBanner', () => {
  it('draws a warning with a bold title and a text as the HF page does', () => {
    const out = html(<AlertBanner kind="warn" title="This mobile number is already registered." text="Sign in with a code instead. Your progress is saved." />);
    expect(out).toMatch(/^<div class="cx-alert warn" role="status"><svg [^>]*aria-hidden="true">.*<\/svg><div><strong><span>This mobile number is already registered\.<\/span><\/strong><br\/><span>Sign in with a code instead\. Your progress is saved\.<\/span><\/div><\/div>$/);
  });

  it.each([['info', 'cx-alert info', 'status'], ['warn', 'cx-alert warn', 'status'], ['err', 'cx-alert err', 'alert'], ['plain', 'cx-alert', 'status']] as const)('kind %s gives class %s and role %s', (kind, cls, role) => {
    const out = html(<AlertBanner kind={kind} text="x" />);
    expect(out).toContain(`class="${cls}"`);
    expect(out).toContain(`role="${role}"`);
  });

  it('draws the plain kind with the neutral colours of the HF page', () => {
    expect(html(<AlertBanner kind="plain" text="x" />)).toContain('background:var(--neutral-50);border-color:var(--stroke-100)');
  });

  it('shows a title or text that holds markup or script as plain text', () => {
    const out = html(<AlertBanner kind="err" title="<script>alert(1)</script>" text={'"><img src=x onerror=alert(1)>'} />);
    expect(out).not.toMatch(/<(script|img)/i);
    expect(out).toContain('&lt;script&gt;');
  });

  it('draws children (a text with a bold name) in place of the text', () => {
    const out = html(<AlertBanner kind="info">You are at <strong>Singh Motors</strong></AlertBanner>);
    expect(out).toContain('<div>You are at <strong>Singh Motors</strong></div>');
  });

  it('puts action buttons under the box', () => {
    const out = html(<AlertBanner kind="err" text="The full text did not load." actions={<a className="cx-btn sec" href="#">Try again</a>} />);
    expect(out.endsWith('<div style="margin-top:8px"><a class="cx-btn sec" href="#">Try again</a></div>')).toBe(true);
  });
});
