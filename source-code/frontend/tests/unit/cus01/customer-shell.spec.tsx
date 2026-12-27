/**
 * @file    customer-shell.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-007
 * @subtask ST-CUS01-007-FE-15
 * @hf      HF-CUS-01-welcome.html (cx-app)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the frame of every customer screen holds the header, the body of the screen (which brings its own action bar) and
 * a free place for the idle notice; it applies the tenant look through variables and names no tenant.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { CustomerShell } from '@/components/layout/CustomerShell';
import { TenantLookStore, TenantProvider } from '@/providers/tenant.provider';

const store = new TenantLookStore();
store.setLook({ programmeName: 'Road Mitra', theme: { '--primary-500': '#0A5' } });
const shell = (props: Partial<Parameters<typeof CustomerShell>[0]> = {}): string =>
  renderToStaticMarkup(<TenantProvider store={store}><CustomerShell {...props}><div className="cx-body">BODY</div></CustomerShell></TenantProvider>);

describe('CustomerShell', () => {
  it('places the header, then the body, in one cx-app frame', () => {
    const out = shell();
    expect(out).toMatch(/<div class="cx-app"><header class="cx-head">.*<\/header><div class="cx-body">BODY<\/div><\/div>/);
  });

  it('applies the tenant look as CSS variables', () => {
    expect(shell()).toContain('style="display:contents;--primary-500:#0A5"');
  });

  it('leaves a slot for the idle notice after the body', () => {
    const out = shell({ idleSlot: <aside data-testid="idle">IDLE</aside> });
    expect(out).toContain('<div class="cx-body">BODY</div><aside data-testid="idle">IDLE</aside></div>');
  });

  it('passes the back address and the home address to the header', () => {
    const out = shell({ backHref: '/register', homeHref: '/?dealerToken=t' });
    expect(out).toContain('<a class="cx-back" href="/register"');
    expect(out).toContain('<a class="cx-logo" href="/?dealerToken=t">');
  });

  it('holds no tenant name of its own', () => {
    const out = renderToStaticMarkup(<CustomerShell><div className="cx-body">x</div></CustomerShell>);
    expect(out).not.toMatch(/hero|motocorp|road mitra|suraksha/i);
  });
});
