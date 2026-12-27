/**
 * @file    action-bar.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-007
 * @subtask ST-CUS01-007-FE-19
 * @hf      HF-CUS-01-welcome.html (cx-action, cx-btn, cx-btn sec, cx-btn dis)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the bar at the foot of a screen shows a primary and a secondary button as the HF page draws them; a link when the
 * button goes to another screen, a button otherwise; a disabled button cannot be tapped; texts are shown as plain text.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { ActionBar } from '@/components/ui/ActionBar';

const html = (props: Parameters<typeof ActionBar>[0]): string => renderToStaticMarkup(<ActionBar {...props} />);

describe('ActionBar', () => {
  it('draws a primary link and a secondary link as the welcome page does', () => {
    expect(html({ primary: { label: 'Get started', href: '/register' }, secondary: { label: 'I already registered', href: '/code' } })).toBe(
      '<div class="cx-action"><a class="cx-btn" href="/register">Get started</a><a class="cx-btn sec" href="/code">I already registered</a></div>',
    );
  });

  it('draws a button for an action that stays on the screen', () => {
    expect(html({ primary: { label: 'Send code', testId: 'send' } })).toBe('<div class="cx-action"><button type="button" class="cx-btn" data-testid="send">Send code</button></div>');
  });

  it('draws a disabled button that is not a link even when it has an address', () => {
    const out = html({ primary: { label: 'Verify', disabled: true, href: '/x' }, secondary: { label: 'Back to start', href: '/' } });
    expect(out).toContain('<button type="button" class="cx-btn dis" disabled="">Verify</button>');
    expect(out).not.toContain('href="/x"');
  });

  it('draws nothing for a missing button', () => {
    expect(html({})).toBe('<div class="cx-action"></div>');
    expect(html({ secondary: { label: 'Use another number', href: '#' } })).toBe('<div class="cx-action"><a class="cx-btn sec" href="#">Use another number</a></div>');
  });

  it('shows a label that holds markup as plain text', () => {
    const out = html({ primary: { label: '<img src=x onerror=alert(1)>' } });
    expect(out).not.toContain('<img');
    expect(out).toContain('&lt;img');
  });
});
