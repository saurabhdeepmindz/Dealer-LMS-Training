/**
 * @file    OutputEncoder.spec.tsx
 * @module  Frontend
 * @story   US-PLT01-003
 * @subtask ST-PLT01-003-FE-01
 * @tc      TC-PLT01-003-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: text that holds markup or script is put on the page as text; it is escaped, so the browser shows the characters
 * and does not run them; hidden direction-change characters and control characters are removed.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { OutputEncoder } from '../../src/components/shared/OutputEncoder';

const html = (text: unknown, props: Record<string, unknown> = {}): string => renderToStaticMarkup(<OutputEncoder text={text as never} {...props} />);

describe('OutputEncoder', () => {
  it('shows a plain text unchanged inside one span', () => {
    expect(html('Welcome, Asha')).toBe('<span>Welcome, Asha</span>');
  });

  it.each([
    '<script>alert(1)</script>',
    '"><img src=x onerror=alert(1)>',
    "'><svg/onload=alert(1)>",
    '<a href="javascript:alert(1)">x</a>',
    '</span><script>steal()</script>',
    '&lt;already&gt; <b>bold</b>',
  ])('escapes the markup in %j so no tag is made', (hostile) => {
    const out = html(hostile);
    expect(out).not.toMatch(/<(script|img|svg|a|b)[\s>/]/i);
    expect(out.startsWith('<span>')).toBe(true);
    expect(out.endsWith('</span>')).toBe(true);
    expect(out.slice(6, -7)).not.toContain('<');
    expect(out.slice(6, -7)).not.toContain('>');
  });

  it('keeps the characters readable: the escaped text decodes to the original', () => {
    const text = '5 < 6 && "x" > \'y\'';
    const body = html(text).slice(6, -7);
    const decoded = body.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&amp;/g, '&');
    expect(decoded).toBe(text);
  });

  it('removes hidden direction-change characters and control characters', () => {
    expect(html('invoice\u202Etxt.exe')).toBe('<span>invoicetxt.exe</span>');
    expect(html('a\u2066b\u2069c\u0000d\u0007e')).toBe('<span>abcde</span>');
  });

  it('keeps line breaks only when asked (multiline), and then as a style, not as markup', () => {
    expect(html('a\nb')).toBe('<span>a b</span>');
    const out = html('a\nb', { multiline: true });
    expect(out).toContain('white-space:pre-wrap');
    expect(out).toContain('a\nb');
  });

  it('shows a number as text and nothing for empty, an object, a list or a function', () => {
    expect(html(42)).toBe('<span>42</span>');
    for (const v of [undefined, null, { toString: () => '<b>' }, ['<b>'], () => '<b>']) expect(html(v)).toBe('<span></span>');
  });

  it('cannot be given markup to place on the page: an html or children prop is ignored', () => {
    const out = html('safe', { dangerouslySetInnerHTML: { __html: '<script>x()</script>' }, children: '<b>x</b>' });
    expect(out).toBe('<span>safe</span>');
  });

  it('lets the caller choose only a small set of elements', () => {
    expect(html('x', { as: 'p' })).toBe('<p>x</p>');
    expect(html('x', { as: 'script' })).toBe('<span>x</span>');
    expect(html('x', { as: 'iframe' })).toBe('<span>x</span>');
  });

  it('encode() gives the same clean text for a place that is not a component (a title, an attribute value)', () => {
    expect(OutputEncoder.encode('a\u202Eb\nc')).toBe('ab c');
    expect(OutputEncoder.encode(undefined)).toBe('');
  });
});
