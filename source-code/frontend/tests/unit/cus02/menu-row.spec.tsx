/**
 * @file    menu-row.spec.tsx
 * @module  Frontend
 * @story   US-CUS02-007
 * @subtask ST-CUS02-007-FE-03
 * @tc      supporting (no case id of its own); markup of HF-CUS-20 rows
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: a menu row draws the HF cx-row: a link or a button, an icon, a bold label with a small line, and a percentage, an arrow or nothing at the end; the danger row is a button.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { MenuRow } from '@/features/auth/components/MenuRow';

const ICON = 'M12 20V10M18 20V4M6 20v-4';
const draw = (props: Record<string, unknown>) => renderToStaticMarkup(<MenuRow icon={ICON} title="My progress" sub="Stage 1 of 3 started, 1 lesson done" {...props} />);

describe('MenuRow markup (HF-CUS-20 cx-row)', () => {
  it('a link row is <a class="cx-row" href> with an icon, then span.g holding b and small', () => {
    const out = draw({ href: '/home', end: { kind: 'percent', value: 11 } });
    expect(out.startsWith('<a class="cx-row" href="/home"><svg class="ic"')).toBe(true);
    expect(out).toContain('<span class="g"><b>My progress</b><small>Stage 1 of 3 started, 1 lesson done</small></span>');
  });
  it('shows a percentage at the end of a progress row', () => {
    expect(draw({ href: '/home', end: { kind: 'percent', value: 11 } })).toContain('<span class="pct">11%</span>');
  });
  it('shows an arrow at the end of a certificate row', () => {
    const out = draw({ href: '/certificate', end: { kind: 'arrow' } });
    expect(out).toContain('<path d="m9 6 6 6-6 6"></path></svg></a>');
  });
  it('a button row is <button type="button" class="cx-row danger"> and has no end', () => {
    const out = draw({ danger: true, onPress: () => undefined, title: 'Exit session', sub: 'Finish for now' });
    expect(out.startsWith('<button type="button" class="cx-row danger"><svg')).toBe(true);
    expect(out).toContain('<b>Exit session</b><small>Finish for now</small>');
    expect(out.endsWith('</span></button>')).toBe(true);
  });
  it('shows Hindi text as it is given', () => {
    const out = draw({ href: '/home', title: 'मेरी प्रगति', sub: 'चरण 1 / 3 शुरू, 1 पाठ पूरा' });
    expect(out).toContain('<b>मेरी प्रगति</b><small>चरण 1 / 3 शुरू, 1 पाठ पूरा</small>');
  });
  it('shows text as text and keeps a script out of the address', () => {
    const out = draw({ href: 'javascript:alert(1)', title: '<b>x</b>' });
    expect(out).not.toContain('javascript:');
    expect(out).toContain('&lt;b&gt;x&lt;/b&gt;');
  });
  it('a percentage is clamped to 0..100 and a bad number shows 0', () => {
    expect(draw({ href: '/h', end: { kind: 'percent', value: 140 } })).toContain('100%');
    expect(draw({ href: '/h', end: { kind: 'percent', value: Number.NaN } })).toContain('>0%<');
  });
});
