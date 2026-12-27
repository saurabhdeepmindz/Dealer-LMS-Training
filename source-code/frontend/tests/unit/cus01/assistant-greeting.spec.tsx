/**
 * @file    assistant-greeting.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-007
 * @subtask ST-CUS01-007-FE-18
 * @hf      HF-CUS-01-welcome.html (cx-asst, cx-avatar), HF-CUS-02 (cx-asst compact)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the assistant box shows the assistant's name and the label set by the tenant with a greeting text, in a full or a
 * compact form; every value is plain text; the conversation itself is not here (it is a separate code base).
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { AssistantGreeting } from '@/components/shared/AssistantGreeting';
import { TenantLookStore, TenantProvider } from '@/providers/tenant.provider';

const store = new TenantLookStore();
store.setLook({ programmeName: 'Road Mitra', assistantName: 'Mitra', assistantLabel: 'AI assistant', languages: ['en', 'hi'] });
const html = (el: React.ReactElement): string => renderToStaticMarkup(<TenantProvider store={store}>{el}</TenantProvider>);
const inner = (out: string): string => out.replace('<div style="display:contents">', '').replace(/<\/div>$/, '');

describe('AssistantGreeting', () => {
  it('draws the full form with the name, the label and the greeting', () => {
    expect(inner(html(<AssistantGreeting text="Hi, I'm Mitra." />))).toBe(
      '<div class="cx-asst"><span class="cx-avatar " aria-hidden="true">M</span><div style="min-width:0"><div class="cx-asst-name"><span>Mitra</span> <span>· <span>AI assistant</span></span></div><div class="cx-asst-text"><span>Hi, I&#x27;m Mitra.</span></div></div></div>',
    );
  });

  it('draws the compact form for the registration, consent and code screens', () => {
    const out = html(<AssistantGreeting text="Type it here." variant="compact" />);
    expect(out).toContain('<div class="cx-asst compact"><span class="cx-avatar sm" aria-hidden="true">M</span>');
  });

  it('leaves the label out when the tenant sets none', () => {
    const bare = new TenantLookStore();
    bare.setLook({ assistantName: 'Guide' });
    const out = renderToStaticMarkup(<TenantProvider store={bare}><AssistantGreeting text="Hello" /></TenantProvider>);
    expect(out).toContain('<span class="cx-avatar " aria-hidden="true">G</span>');
    expect(out).not.toContain('·');
  });

  it('shows a name, label or greeting with markup or script as plain text', () => {
    const hostile = new TenantLookStore();
    hostile.setLook({ assistantName: '<script>x</script>', assistantLabel: '<img src=x onerror=1>' });
    const out = renderToStaticMarkup(<TenantProvider store={hostile}><AssistantGreeting text={'"><svg onload=alert(1)>'} /></TenantProvider>);
    expect(out).not.toMatch(/<(script|img|svg)/i);
  });

  it('uses the neutral name before the entry answer arrives', () => {
    const out = renderToStaticMarkup(<AssistantGreeting text="Hello" />);
    expect(out).toContain('Assistant');
    expect(out).toContain('>A</span>');
  });
});
