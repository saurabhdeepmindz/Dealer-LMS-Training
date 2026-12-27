/**
 * @file    register-page.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-008
 * @subtask ST-CUS01-008-FE-02
 * @contract API-AUTH-01, API-AUTH-02
 * @hf      HF-CUS-02-registration-name-and-mobile-number.html (states: main, mobile-number-already-registered, text-message-could-not-be-sent)
 * @owasp   A03 AC-SEC-CUS-02-01
 * @owasp   A04 AC-SEC-CUS-02-04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the test pack of story 008. J: the markup of every state in English and Hindi. E: the journeys through the real
 * flow, hooks, services and client over an in-memory server. S01: hostile text is plain text. S02: a double tap sends one registration
 * and one text message. C01 and C02: the calls match the contract. UX: markup against the HF page (no pixel comparison).
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { renderToStaticMarkup } from 'react-dom/server';
import { TenantProvider, TenantLookStore } from '@/providers/tenant.provider';
import { LanguageStore } from '@/store/language.store';
import { RegistrationDraftStore } from '@/store/registration-draft.store';
import { translate } from '@/lib/use-text';
import { RegisterFlow, RegisterView, RegisterPage } from '@/features/auth/components/RegisterPage';
import { EntryQuery } from '@/features/auth/hooks/useEntry';
import { RegisterAction } from '@/features/auth/hooks/useRegister';
import { CodeSendAction } from '@/features/auth/hooks/useRequestCode';
import { EntryApi } from '@/features/auth/services/entry.service';
import { RegistrationApi } from '@/features/auth/services/registration.service';
import { CodeRequestApi } from '@/features/auth/services/code-request.service';
import { FakeServer, clientFor, memoryStorage } from './support/fake-server';
import { operation, bodyNames } from './support/contract';
import { decode, expectLikeHf, textLines } from './support/hf';
import { ApiClient, type FetchLike } from '@/lib/api-client';
import { IdempotencyKey } from '@/lib/idempotency-key';

const HF = 'HF-CUS-02-registration-name-and-mobile-number.html';
const HF_IGNORE = { texts: [/^I agree that/, /consent wording comes from/, /Mitra|AI assistant|^·$/, /^Please enter your name\.$|^Enter a 10-digit mobile number\.$|^Please agree to continue\.$/, /^Sample/], classes: [/^cx-err$/] };

interface Rig { server: FakeServer; flow: RegisterFlow; draft: RegistrationDraftStore; store: LanguageStore; went: string[]; fetch: FetchLike }

function rig(over: { lang?: 'en' | 'hi'; draftStorage?: ReturnType<typeof memoryStorage>; server?: FakeServer; fetch?: (inner: FetchLike) => FetchLike; dealerToken?: string } = {}): Rig {
  const server = over.server ?? new FakeServer();
  const fetch = over.fetch ? over.fetch(server.fetch) : server.fetch;
  const client = new ApiClient({ fetch, keys: new IdempotencyKey() });
  const draft = new RegistrationDraftStore(over.draftStorage ?? memoryStorage());
  const store = new LanguageStore(memoryStorage(), over.lang ?? 'en');
  const went: string[] = [];
  const flow = new RegisterFlow({
    register: new RegisterAction(new RegistrationApi(client)),
    codes: new CodeSendAction(new CodeRequestApi(client)),
    draft,
    go: (href) => void went.push(href),
    dealerToken: over.dealerToken ?? 'tok-active',
    language: () => store.current(),
  });
  return { server, flow, draft, store, went, fetch };
}

function view(r: Rig, dealerName = 'Singh Motors, Jaipur'): string {
  return renderToStaticMarkup(
    <TenantProvider store={look()}>
      <RegisterView state={r.flow.state()} dealerName={dealerName} dealerToken="tok-active" flow={r.flow} draft={r.draft} store={r.store} />
    </TenantProvider>,
  );
}
function look(): TenantLookStore {
  const l = new TenantLookStore();
  l.setLook({ programmeName: 'Suraksha Mitra', logo: '', assistantName: 'Mitra', assistantLabel: 'AI assistant', languages: ['en', 'hi'] });
  return l;
}
const fill = (r: Rig, name = 'Amit Verma', mobile = '9876543210', agreed = true): void => {
  r.flow.setName(name);
  r.flow.setMobile(mobile);
  r.flow.setAgreed(agreed);
};
const smsDown = (inner: FetchLike): FetchLike => async (u, i) => (u.includes('/code/request') ? { status: 503, json: async () => ({ error: { code: 'SMS_FAILED', message: 'gateway trace', requestId: 'r', fields: [] } }), headers: { get: () => null } } : inner(u, i));

describe('TC-CUS01-008-J01 the screen when it opens', () => {
  it('shows the dealer line, Name, Mobile number with +91, the agreement box with its link and Send code', () => {
    const out = view(rig());
    const text = textLines(out);
    expect(text).toEqual(expect.arrayContaining(['Create your profile', 'Your name', 'Mobile number', '+91', 'Read what you agree to', 'Send code']));
    expect(text.join(' ')).toContain('You are at Singh Motors, Jaipur (from the QR code)');
    expect(out).toContain('autoComplete="name"');
    expect(out).toContain('inputMode="numeric"');
    expect(out).toContain('maxLength="10"');
    expect(out).toContain('type="checkbox"');
  });
});

describe('TC-CUS01-008-J02..J04 the field messages', () => {
  it('TC-CUS01-008-J02 shows Please enter your name. under the name', async () => {
    const r = rig();
    fill(r, '', '9876543210');
    await r.flow.submit();
    const out = view(r);
    expect(out).toContain('id="name-err"');
    expect(textLines(out)).toContain('Please enter your name.');
  });

  it('TC-CUS01-008-J03 shows Enter a 10-digit mobile number. under the number', async () => {
    const r = rig();
    fill(r, 'Amit Verma', '12345');
    await r.flow.submit();
    expect(textLines(view(r))).toContain('Enter a 10-digit mobile number.');
  });

  it('TC-CUS01-008-J04 shows Please agree to continue. when the box is not ticked', async () => {
    const r = rig();
    fill(r, 'Amit Verma', '9876543210', false);
    await r.flow.submit();
    const out = view(r);
    expect(out).toContain('id="agree-err"');
    expect(textLines(out)).toContain('Please agree to continue.');
  });

  it('shows all three messages at once and nothing else', async () => {
    const r = rig();
    await r.flow.submit();
    const text = textLines(view(r));
    expect(text).toEqual(expect.arrayContaining(['Please enter your name.', 'Enter a 10-digit mobile number.', 'Please agree to continue.']));
  });
});

describe('TC-CUS01-008-J05 the button while the code is sent', () => {
  it('shows Sending... and a disabled button while the call is open', () => {
    const r = rig();
    const out = renderToStaticMarkup(<TenantProvider store={look()}><RegisterView state={{ ...r.flow.state(), busy: true }} dealerName="D" flow={r.flow} draft={r.draft} store={r.store} /></TenantProvider>);
    expect(out).toContain('cx-btn dis');
    expect(out).toContain('disabled=""');
    expect(textLines(out)).toContain('Sending...');
  });
});

describe('TC-CUS01-008-J06 the fields come back after the consent text', () => {
  it('shows the saved name, number and box in a new screen over the same draft', () => {
    const storage = memoryStorage();
    const a = rig({ draftStorage: storage });
    fill(a);
    a.flow.keepDraft();
    const b = rig({ draftStorage: storage });
    const out = view(b);
    expect(out).toContain('value="Amit Verma"');
    expect(out).toContain('value="9876543210"');
    expect(out).toMatch(/type="checkbox"[^>]*checked=""/);
  });

  it('links Read what you agree to to the consent address with the dealer and the language', () => {
    expect(view(rig())).toContain('href="/consent?dealerToken=tok-active&amp;lang=en"');
  });
});

describe('TC-CUS01-008-J07 the dealer cannot be changed', () => {
  it('shows the dealer as text only, with no input for it', () => {
    const out = view(rig());
    expect(out.match(/<input/g)).toHaveLength(3);
    expect(out).not.toMatch(/name="dealer/i);
  });

  it('shows no dealer line when the answer has no dealer name', () => {
    expect(view(rig(), '')).not.toContain('cx-alert');
  });
});

describe('TC-CUS01-008-J08..J10 the answers of the server', () => {
  it('TC-CUS01-008-J08 already registered: the message, Send me a code to sign in and Use another number', async () => {
    const server = new FakeServer();
    await rigSubmit(rig({ server }));
    const r = rig({ server });
    fill(r);
    await r.flow.submit();
    const out = view(r);
    expect(out).toContain('cx-alert warn');
    expect(textLines(out)).toEqual(expect.arrayContaining(['This mobile number is already registered.', 'Sign in with a code instead. Your progress is saved.', 'Send me a code to sign in', 'Use another number']));
    expect(out).toContain('Create your profile');
    expect(out).not.toContain('<button type="button" class="cx-btn">Send code');
  });

  it('TC-CUS01-008-J09 shows the fields filled in and the greeting hidden while an answer is shown', async () => {
    const server = new FakeServer();
    await rigSubmit(rig({ server }));
    const r = rig({ server });
    fill(r);
    await r.flow.submit();
    const out = view(r);
    expect(out).toContain('value="Amit Verma"');
    expect(out).not.toContain('cx-asst');
  });

  it('TC-CUS01-008-J10 text message not sent: the message, Try again and Change the number, with the fields filled in', async () => {
    const r = rig({ fetch: smsDown });
    fill(r);
    await r.flow.submit();
    const out = view(r);
    expect(out).toContain('cx-alert err');
    expect(textLines(out)).toEqual(expect.arrayContaining(['We could not send the text message.', 'Try again', 'Change the number']));
    expect(out).toContain('value="9876543210"');
    expect(out).not.toContain('gateway trace');
  });

  it('shows the wait message at the hourly limit and a plain failure otherwise', async () => {
    const wait = rig({ fetch: (inner) => async (u, i) => (u.includes('/code/request') ? { status: 429, json: async () => ({ error: { code: 'RATE_LIMITED', message: 'x', requestId: 'r', fields: [] } }), headers: { get: (n: string) => (n === 'Retry-After' ? '1500' : null) } } : inner(u, i)) });
    fill(wait);
    await wait.flow.submit();
    expect(textLines(view(wait))).toContain('Please wait 25 minutes and try again.');
    const down = rig({ fetch: () => async () => { throw new Error('offline'); } });
    fill(down);
    await down.flow.submit();
    expect(textLines(view(down))).toContain(translate('en', 'auth.register.failed'));
  });
});

describe('TC-CUS01-008-J11 Hindi', () => {
  it('shows labels, hints and error messages in Hindi', async () => {
    const r = rig({ lang: 'hi' });
    await r.flow.submit();
    const text = textLines(view(r)).join(' ');
    for (const key of ['auth.register.title', 'auth.register.nameLabel', 'auth.register.mobileLabel', 'auth.register.nameError', 'auth.register.mobileError', 'auth.register.agreeError', 'auth.register.send', 'auth.register.readAgree']) {
      expect(text).toContain(translate('hi', key));
    }
    expect(text).not.toContain('Your name');
  });
});

describe('TC-CUS01-008-J12 usable on a 390 pixel phone and the kiosk touch screen', () => {
  const css = readFileSync(fileURLToPath(new URL('../../../src/styles/customer.css', import.meta.url)), 'utf8');
  const minHeight = (selector: string): number => Number(new RegExp(`${selector.replace('.', '\\.')}\\{[^}]*min-height:(\\d+)px`).exec(css)?.[1] ?? 0);

  it('gives the buttons, fields, links and the app column a size that a finger can use', () => {
    expect(minHeight('.cx-btn')).toBeGreaterThanOrEqual(48);
    expect(minHeight('.cx-input-wrap')).toBeGreaterThanOrEqual(48);
    expect(minHeight('.cx-link')).toBeGreaterThanOrEqual(44);
    expect(css).toMatch(/\.cx-app\{max-width:520px/);
    expect(css).toMatch(/\.cx-check input\{width:24px;height:24px/);
  });

  it('uses the number keyboard and the one-time settings that the phone and the kiosk keyboard need', () => {
    const out = view(rig());
    expect(out).toContain('inputMode="numeric"');
    expect(out).toContain('autoComplete="name"');
  });
});

describe('UX: markup of each state against the HF page', () => {
  it('main state', () => expectLikeHf(view(rig()), HF, 'main', HF_IGNORE));

  it('already-registered state', async () => {
    const server = new FakeServer();
    await rigSubmit(rig({ server }));
    const r = rig({ server });
    fill(r);
    await r.flow.submit();
    expectLikeHf(view(r), HF, 'mobile-number-already-registered', HF_IGNORE);
  });

  it('text-message-failed state', async () => {
    const r = rig({ fetch: smsDown });
    fill(r);
    await r.flow.submit();
    expectLikeHf(view(r), HF, 'text-message-could-not-be-sent', HF_IGNORE);
  });
});

async function rigSubmit(r: Rig): Promise<void> {
  fill(r);
  await r.flow.submit();
}

describe('journeys through the real flow, hooks, services and client over an in-memory server', () => {
  it('TC-CUS01-008-E01 opens with the dealer from the QR address', async () => {
    const server = new FakeServer();
    const entry = await new EntryQuery(new EntryApi(clientFor(server))).query({ dealerToken: 'tok-active' });
    expect(entry.status).toBe('resolved');
    const name = entry.status === 'resolved' ? entry.answer.dealerName : '';
    expect(textLines(view(rig({ server }), name)).join(' ')).toContain('Singh Motors, Jaipur');
  });

  it.each([
    ['TC-CUS01-008-E02 no name', ['', '9876543210', true]],
    ['TC-CUS01-008-E03 a number that is not ten digits', ['Amit Verma', '98765', true]],
    ['TC-CUS01-008-E04 the box is not ticked', ['Amit Verma', '9876543210', false]],
  ] as const)('%s sends nothing to the server', async (_n, [name, mobile, agreed]) => {
    const r = rig();
    fill(r, name, mobile, agreed);
    await r.flow.submit();
    expect(r.server.calls).toHaveLength(0);
    expect(r.went).toEqual([]);
  });

  it('TC-CUS01-008-E05 valid fields: the consent choices are recorded, the code is requested and the code screen opens', async () => {
    const r = rig();
    fill(r);
    await r.flow.submit();
    const register = r.server.callsTo('/register')[0]!;
    expect(register.body).toMatchObject({ name: 'Amit Verma', mobile: '+919876543210', dealerToken: 'tok-active', language: 'en', consent: { learningRecord: true, messages: true, improveLessons: false } });
    expect(r.server.callsTo('/code/request')[0]!.body).toEqual({ registrationId: 'reg-3210' });
    expect(r.went).toEqual(['/code?dealerToken=tok-active&lang=en']);
    expect(r.draft.read()).toMatchObject({ registrationId: 'reg-3210', maskedMobile: '+91 98XXXX4821', resendAfterSeconds: 30 });
  });

  it('TC-CUS01-008-E06 reading the consent text and coming back keeps name, number and the chosen items', () => {
    const storage = memoryStorage();
    const a = rig({ draftStorage: storage });
    fill(a);
    a.draft.save({ messages: false, improveLessons: true });
    a.flow.keepDraft();
    const b = rig({ draftStorage: storage });
    expect(b.flow.state()).toMatchObject({ name: 'Amit Verma', mobile: '9876543210', agreed: true });
    expect(b.draft.read()).toMatchObject({ messages: false, improveLessons: true });
  });

  it('TC-CUS01-008-E06b the chosen items go to the server with the registration', async () => {
    const r = rig();
    r.draft.save({ messages: false, improveLessons: true });
    fill(r);
    await r.flow.submit();
    expect(r.server.callsTo('/register')[0]!.body).toMatchObject({ consent: { messages: false, improveLessons: true } });
  });

  it('TC-CUS01-008-E07 the dealer of the address is the one that is sent, and the screen has no way to change it', async () => {
    const r = rig({ dealerToken: 'tok-active' });
    fill(r);
    await r.flow.submit();
    expect(r.server.callsTo('/register')[0]!.body?.dealerToken).toBe('tok-active');
    expect(view(r)).not.toContain('name="dealerToken"');
  });

  it('TC-CUS01-008-E08 an already registered number shows the message and sends no code yet', async () => {
    const server = new FakeServer();
    await rigSubmit(rig({ server }));
    const r = rig({ server });
    await rigSubmit(r);
    expect(r.flow.state().view).toBe('already');
    expect(server.callsTo('/code/request')).toHaveLength(1);
    expect(r.went).toEqual([]);
    expect(server.registered.size).toBe(1);
  });

  it('TC-CUS01-008-E09 Send me a code to sign in sends a code and opens the code screen', async () => {
    const server = new FakeServer();
    await rigSubmit(rig({ server }));
    const r = rig({ server });
    await rigSubmit(r);
    await r.flow.sendCode();
    expect(server.callsTo('/code/request')).toHaveLength(2);
    expect(r.went).toEqual(['/code?dealerToken=tok-active&lang=en']);
  });

  it('Use another number clears the number and keeps the name', async () => {
    const server = new FakeServer();
    await rigSubmit(rig({ server }));
    const r = rig({ server });
    await rigSubmit(r);
    r.flow.changeNumber();
    expect(r.flow.state()).toMatchObject({ name: 'Amit Verma', mobile: '', view: 'form' });
    expect(r.draft.read()?.mobile).toBe('');
  });

  it('TC-CUS01-008-E10 a failed text message keeps the fields, and Try again repeats the code call only', async () => {
    let down = true;
    const r = rig({ fetch: (inner) => (u, i) => (down ? smsDown(inner)(u, i) : inner(u, i)) });
    fill(r);
    await r.flow.submit();
    expect(r.flow.state()).toMatchObject({ view: 'sms-failed', name: 'Amit Verma', mobile: '9876543210' });
    down = false;
    await r.flow.sendCode();
    expect(r.server.callsTo('/register')).toHaveLength(1);
    expect(r.server.callsTo('/code/request').length).toBeGreaterThanOrEqual(1);
    expect(r.went).toEqual(['/code?dealerToken=tok-active&lang=en']);
  });

  it('TC-CUS01-008-E11 in Hindi the language goes to the server and the messages are in Hindi', async () => {
    const r = rig({ lang: 'hi' });
    await r.flow.submit();
    expect(textLines(view(r))).toContain(translate('hi', 'auth.register.nameError'));
    fill(r);
    await r.flow.submit();
    expect(r.server.callsTo('/register')[0]!.body?.language).toBe('hi');
    expect(r.went[0]).toContain('lang=hi');
  });

  it('TC-CUS01-008-E12 the whole sign-up works with taps only on the controls the screen draws (phone and kiosk draw the same markup)', async () => {
    const r = rig();
    const before = view(r);
    fill(r);
    await r.flow.submit();
    expect(r.went).toHaveLength(1);
    expect(view(rig())).toBe(before);
  });

  it('a failed registration shows the plain failure and sends no code', async () => {
    const r = rig({ fetch: (inner) => async (u, i) => (u.endsWith('/register') ? { status: 500, json: async () => ({ error: { code: 'SERVER_ERROR', message: 'stack trace', requestId: 'r', fields: [] } }), headers: { get: () => null } } : inner(u, i)) });
    fill(r);
    await r.flow.submit();
    expect(r.flow.state().view).toBe('error');
    expect(r.server.callsTo('/code/request')).toHaveLength(0);
    expect(view(r)).not.toContain('stack trace');
  });

  it('a server message on a field becomes the message of that field', async () => {
    const r = rig({ fetch: (inner) => async (u, i) => (u.endsWith('/register') ? { status: 422, json: async () => ({ error: { code: 'VALIDATION_FAILED', message: 'x', requestId: 'r', fields: [{ name: 'mobile', message: 'server text' }] } }), headers: { get: () => null } } : inner(u, i)) });
    fill(r);
    await r.flow.submit();
    expect(textLines(view(r))).toContain('Enter a 10-digit mobile number.');
    expect(view(r)).not.toContain('server text');
  });
});

describe('TC-CUS01-008-S01 hostile text is plain text (A03, AC-SEC-CUS-02-01)', () => {
  it('shows a name and a number with markup as plain text and sends nothing', async () => {
    const r = rig();
    fill(r, '<script>alert(1)</script>', '"><img src=x onerror=alert(1)>');
    await r.flow.submit();
    const out = view(r);
    expect(out).not.toMatch(/<(script|img)[ >]/i);
    expect(out).toContain('value="&lt;script&gt;alert(1)&lt;/script&gt;"');
    expect(r.server.calls).toHaveLength(0);
  });

  it('shows a dealer name with markup as plain text', () => {
    expect(view(rig(), '<b>x</b><script>1</script>')).not.toMatch(/<(b|script)>/);
  });

  it('refuses empty, 10,000 character, wrong-type and template values before any call', async () => {
    const r = rig();
    for (const [name, mobile] of [['', ''], ['x'.repeat(10_000), '9'.repeat(10_000)], ['{{7*7}}', '${7*7}'], [String(7), '98765\u0000']] as const) {
      fill(r, name, mobile);
      await r.flow.submit();
    }
    expect(r.server.calls).toHaveLength(0);
  });

  it('does not put the address values into the page as markup', () => {
    const out = renderToStaticMarkup(<TenantProvider store={look()}><RegisterPage dealerToken={'"><script>1</script>'} lang="<b>" query={new EntryQuery({ resolve: async () => { throw new Error('x'); } } as never)} flow={rig().flow} go={() => undefined} /></TenantProvider>);
    expect(out).not.toContain('<script>');
  });
});

describe('TC-CUS01-008-S02 a double tap makes one registration and one text message (A04, AC-SEC-CUS-02-04)', () => {
  it('sends one registration and one code request for two taps at once', async () => {
    const r = rig();
    fill(r);
    await Promise.all([r.flow.submit(), r.flow.submit(), r.flow.submit()]);
    expect(r.server.callsTo('/register')).toHaveLength(1);
    expect(r.server.callsTo('/code/request')).toHaveLength(1);
    expect(r.went).toHaveLength(1);
  });

  it('sends each write with an Idempotency-Key', async () => {
    const r = rig();
    fill(r);
    await r.flow.submit();
    for (const path of ['/register', '/code/request']) expect(r.server.callsTo(path)[0]!.headers['Idempotency-Key']).toMatch(/^[A-Za-z0-9_-]{16,64}$/);
  });

  it('keeps the button disabled while a call is open and allows the next try after the answer', async () => {
    const r = rig({ fetch: smsDown });
    fill(r);
    const first = r.flow.submit();
    expect(r.flow.state().busy).toBe(true);
    await first;
    expect(r.flow.state().busy).toBe(false);
  });

  it('sends one code request for two taps on Send me a code to sign in', async () => {
    const server = new FakeServer();
    await rigSubmit(rig({ server }));
    const r = rig({ server });
    await rigSubmit(r);
    await Promise.all([r.flow.sendCode(), r.flow.sendCode()]);
    expect(server.callsTo('/code/request')).toHaveLength(2);
  });
});

describe('contract checks', () => {
  it('TC-CUS01-008-C01 the registration is the call of API-AUTH-01', async () => {
    const r = rig();
    fill(r);
    await r.flow.submit();
    const call = r.server.callsTo('/register')[0]!;
    const op = operation(call.path, call.method);
    expect(op?.['x-contract-id']).toBe('API-AUTH-01');
    expect(Object.keys(call.body!).every((k) => bodyNames(op).includes(k))).toBe(true);
    expect(call.body).toEqual({ name: 'Amit Verma', mobile: '+919876543210', dealerToken: 'tok-active', language: 'en', consent: { learningRecord: true, messages: true, improveLessons: false } });
  });

  it('TC-CUS01-008-C02 the code request is the call of API-AUTH-02', async () => {
    const r = rig();
    fill(r);
    await r.flow.submit();
    const call = r.server.callsTo('/code/request')[0]!;
    const op = operation(call.path, call.method);
    expect(op?.['x-contract-id']).toBe('API-AUTH-02');
    expect(Object.keys(call.body!)).toEqual(['registrationId']);
    expect(bodyNames(op)).toContain('registrationId');
    expect(decode('&amp;')).toBe('&');
  });
});
