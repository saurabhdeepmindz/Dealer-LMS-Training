/**
 * @file    form-field.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-008
 * @subtask ST-CUS01-008-FE-04
 * @hf      HF-CUS-02-registration-name-and-mobile-number.html (cx-field, cx-label, cx-input-wrap, cx-prefix, cx-input, cx-err)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a form field has a label above the input, an optional prefix (+91) inside the box and an error text that the screen
 * reader is pointed to; a value or text with markup is shown as text.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { FormField } from '@/components/ui/FormField';

const html = (props: Partial<Parameters<typeof FormField>[0]> = {}): string =>
  renderToStaticMarkup(<FormField id="name" label="Your name" value="Amit Verma" placeholder="e.g. Rahul Verma" autoComplete="name" onChange={() => undefined} {...props} />);

describe('FormField', () => {
  it('draws the label, the input and nothing else when there is no error', () => {
    expect(html()).toBe(
      '<div class="cx-field" id="field-name"><label class="cx-label" for="name"><span>Your name</span></label><div class="cx-input-wrap"><input class="cx-input" id="name" placeholder="e.g. Rahul Verma" autoComplete="name" aria-invalid="false" name="name" value="Amit Verma"/></div></div>',
    );
  });

  it('draws the prefix inside the box, with the mobile settings of the keyboard', () => {
    const out = html({ id: 'mobile', label: 'Mobile number', prefix: '+91', inputMode: 'numeric', maxLength: 10, value: '9876543210' });
    expect(out).toContain('<div class="cx-input-wrap"><span class="cx-prefix">+91</span><input class="cx-input" id="mobile"');
    expect(out).toContain('inputMode="numeric"');
    expect(out).toContain('maxLength="10"');
  });

  it('shows the error in place of the hint and points the input at it', () => {
    const out = html({ error: 'Please enter your name.', hint: 'As on your ID' });
    expect(out).toContain('class="cx-field invalid"');
    expect(out).toContain('aria-invalid="true"');
    expect(out).toContain('aria-describedby="name-err"');
    expect(out).toContain('<div class="cx-err" id="name-err" role="alert"><span>Please enter your name.</span></div>');
    expect(out).not.toContain('As on your ID');
  });

  it('shows the hint when there is no error and points the input at it', () => {
    const out = html({ hint: 'As on your ID' });
    expect(out).toContain('aria-describedby="name-hint"');
    expect(out).toContain('<div class="cx-hint" id="name-hint"><span>As on your ID</span></div>');
  });

  it('can be shown read-only without a change handler', () => {
    const out = renderToStaticMarkup(<FormField id="n" label="N" value="x" />);
    expect(out).toContain('readOnly=""');
  });

  it('shows a value, label or error with markup or script as plain text', () => {
    const out = html({ value: '"><script>alert(1)</script>', label: '<b>x</b>', error: '<img src=x onerror=1>' });
    expect(out).not.toMatch(/<(script|b|img)[ >]/i);
    expect(out).toContain('value="&quot;&gt;&lt;script&gt;alert(1)&lt;/script&gt;"');
  });
});
