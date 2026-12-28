/**
 * @file    resend-link.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-010
 * @subtask ST-CUS01-010-FE-04
 * @contract API-AUTH-02
 * @hf      HF-CUS-04-enter-the-code.html (cx-link, cx-note, cx-center)
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: Resend code counts down from the seconds the service gave and cannot be tapped until zero; when tapped it asks for a
 * new code once, restarts the count, and at the hourly limit shows the wait message.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { ResendLink, resendNow, type ResendDeps } from '@/features/auth/components/ResendLink';
import { CodeSendAction, type CodeSendOutcome } from '@/features/auth/hooks/useRequestCode';
import { LanguageStore } from '@/store/language.store';

const memory = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) }; };
const html = (props: Partial<Parameters<typeof ResendLink>[0]> = {}, lang: 'en' | 'hi' = 'en'): string =>
  renderToStaticMarkup(<ResendLink registrationId="reg-1" seconds={30} store={new LanguageStore(memory(), lang)} {...props} />);

function deps(remaining: number, outcome: CodeSendOutcome, seen: string[] = []): ResendDeps & { seen: string[] } {
  return {
    remaining,
    action: { send: async (id: string) => { seen.push(`send ${id}`); return outcome; } } as Pick<CodeSendAction, 'send'>,
    registrationId: 'reg-1',
    restart: (s) => void seen.push(`restart ${s}`),
    setWait: (m) => void seen.push(`wait ${m}`),
    onOutcome: (o) => void seen.push(`outcome ${o.kind}`),
    seen,
  };
}

describe('ResendLink markup', () => {
  it('counts down: not tappable and shows the seconds left', () => {
    const out = html();
    expect(out).toContain('class="cx-center"');
    expect(out).toContain('Resend code in 30 seconds');
    expect(out).toContain('aria-disabled="true"');
    expect(out).toContain('disabled=""');
    expect(out).toContain('Available after 30 seconds. The number of new codes is limited.');
  });

  it('is tappable at zero seconds', () => {
    const out = html({ seconds: 0 });
    expect(out).toContain('>Resend code</button>');
    expect(out).not.toContain('disabled');
    expect(out).not.toContain('Resend code in');
  });

  it('shows the Hindi text in Hindi', () => {
    expect(html({}, 'hi')).not.toContain('Resend code in');
  });

  it('shows a seconds value from the server as a number only', () => {
    expect(html({ seconds: '30<script>' as never })).not.toContain('<script>');
  });
});

describe('resendNow', () => {
  it('does nothing while the count is not at zero', async () => {
    const d = deps(5, { kind: 'sent', resendAfterSeconds: 30, maskedMobile: '+91 98XXXX4821' });
    await expect(resendNow(d)).resolves.toEqual({ kind: 'blocked' });
    expect(d.seen).toEqual([]);
  });

  it('asks for a new code and restarts the count from the seconds given', async () => {
    const d = deps(0, { kind: 'sent', resendAfterSeconds: 45, maskedMobile: '+91 98XXXX4821' });
    await resendNow(d);
    expect(d.seen).toEqual(['send reg-1', 'wait 0', 'restart 45', 'outcome sent']);
  });

  it('shows the wait message in whole minutes at the hourly limit', async () => {
    const d = deps(0, { kind: 'wait', retryAfterSeconds: 1500 });
    await resendNow(d);
    expect(d.seen).toEqual(['send reg-1', 'wait 25', 'outcome wait']);
  });

  it('rounds the wait up and shows at least one minute', async () => {
    const d = deps(0, { kind: 'wait', retryAfterSeconds: 10 });
    await resendNow(d);
    expect(d.seen[1]).toBe('wait 1');
  });

  it('tells the screen when the text could not be sent, without a wait message', async () => {
    const d = deps(0, { kind: 'send-failed' });
    await resendNow(d);
    expect(d.seen).toEqual(['send reg-1', 'wait 0', 'outcome send-failed']);
  });

  it('sends one call for a double tap', async () => {
    let n = 0;
    let release: (o: CodeSendOutcome) => void = () => undefined;
    const action = new CodeSendAction({ request: () => { n++; return new Promise((r) => { release = r as never; }); } } as never);
    const d = { ...deps(0, { kind: 'error' }), action };
    const a = resendNow(d);
    const b = resendNow(d);
    release({ resendAfterSeconds: 30, maskedMobile: 'm' } as never);
    await Promise.all([a, b]);
    expect(n).toBe(1);
  });
});

describe('ResendLink wait message', () => {
  it('shows the rate limit text with the minutes', () => {
    const out = html({ seconds: 0, waitMinutes: 25 });
    expect(out).toContain('Too many codes were asked for this number. Please wait 25 minutes and try again.');
    expect(out).toContain('role="alert"');
  });
});
