/**
 * @file    customer-header.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-007
 * @subtask ST-CUS01-007-FE-16
 * @hf      HF-CUS-01-welcome.html (cx-head, cx-logo, cx-lang, cx-menu-btn), HF-CUS-02 (cx-back)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the top bar shows the tenant logo and programme name, the language switch and the menu button, and a back arrow when
 * asked; the logo and the names are an image address and text only, never markup.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { CustomerHeader } from '@/components/layout/CustomerHeader';
import { TenantLookStore, TenantProvider } from '@/providers/tenant.provider';

const mk = (raw: Record<string, unknown>) => {
  const s = new TenantLookStore();
  s.setLook(raw);
  return s;
};
const render = (store: TenantLookStore, props: Parameters<typeof CustomerHeader>[0] = {}): string => renderToStaticMarkup(<TenantProvider store={store}><CustomerHeader {...props} /></TenantProvider>);
const LOOK = { programmeName: 'Road Mitra', assistantName: 'Mitra', languages: ['en', 'hi'] };

describe('CustomerHeader', () => {
  it('shows the programme name with the first letter as the mark when the tenant has no logo', () => {
    const out = render(mk(LOOK));
    expect(out).toContain('<header class="cx-head">');
    expect(out).toContain('<span class="cx-logo-mark">R</span>');
    expect(out).toContain('<span class="cx-logo-text"><b><span>Road Mitra</span></b></span>');
  });

  it('shows the tenant logo as an image with no text of its own', () => {
    const out = render(mk({ ...LOOK, logo: 'https://cdn.example.test/logo.png' }));
    expect(out).toContain('<span class="cx-logo-mark"><img src="https://cdn.example.test/logo.png" alt="" width="32" height="32"/></span>');
  });

  it('has the language switch and the menu button on the right', () => {
    const out = render(mk(LOOK), { menuHref: '/menu' });
    expect(out).toContain('<div class="cx-head-r"><div class="cx-lang"');
    expect(out).toContain('<a class="cx-menu-btn" href="/menu" aria-label="Menu">');
  });

  it('shows the back arrow only when asked', () => {
    expect(render(mk(LOOK))).not.toContain('cx-back');
    expect(render(mk(LOOK), { backHref: '/register?dealerToken=t' })).toContain('<a class="cx-back" href="/register?dealerToken=t" aria-label="Back">');
  });

  it('links the logo to the address it is given (the welcome screen with the dealer token)', () => {
    expect(render(mk(LOOK), { homeHref: '/?dealerToken=t' })).toContain('<a class="cx-logo" href="/?dealerToken=t">');
  });

  it('shows a programme name with markup or script as plain text and drops an unsafe logo address', () => {
    const out = render(mk({ ...LOOK, programmeName: '<script>alert(1)</script>', logo: 'javascript:alert(1)' }));
    expect(out).not.toMatch(/<script|javascript:/i);
    expect(out).toContain('&lt;script&gt;');
  });
});
