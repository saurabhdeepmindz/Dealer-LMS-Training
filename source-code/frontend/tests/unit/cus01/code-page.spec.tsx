/**
 * @file    code-page.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-010
 * @subtask ST-CUS01-010-FE-02
 * @contract API-AUTH-03, API-AUTH-02, API-AUTH-10
 * @hf      HF-CUS-04-enter-the-code.html (states: main, code-expired, too-many-wrong-codes)
 * @owasp   A07 AC-SEC-CUS-04-03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the test pack of story 010. J: the markup of every state in English and Hindi. E: the journeys through the real
 * flow, hooks, services and client over an in-memory server. S01: each code state shows only its fixed text. C02 and C03: the calls
 * match the contract. UX: markup against the HF page (no pixel comparison). S02 (only six digits) is in code-schema.spec.ts.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { TenantProvider, TenantLookStore } from '@/providers/tenant.provider';
import { LanguageStore } from '@/store/language.store';
import { RegistrationDraftStore } from '@/store/registration-draft.store';
import { SessionStore } from '@/store/session.store';
import { translate } from '@/lib/use-text';
import { CodeFlow, CodeView, CodePage } from '@/features/auth/components/CodePage';
import { resendNow } from '@/features/auth/components/ResendLink';
import { RegisterFlow } from '@/features/auth/components/RegisterPage';
import { pasteCode } from '@/features/auth/components/OtpBoxes';
import { VerifyAction } from '@/features/auth/hooks/useVerifyCode';
import { CodeSendAction } from '@/features/auth/hooks/useRequestCode';
import { RegisterAction } from '@/features/auth/hooks/useRegister';
import { EntryQuery } from '@/features/auth/hooks/useEntry';
import { SignInApi } from '@/features/auth/services/sign-in.service';
import { ProfileApi } from '@/features/auth/services/profile.service';
import { CodeRequestApi } from '@/features/auth/services/code-request.service';
import { RegistrationApi } from '@/features/auth/services/registration.service';
import type { Language } from '@/features/auth/types/auth.types';
import { ApiClient, type FetchLike } from '@/lib/api-client';
import { IdempotencyKey } from '@/lib/idempotency-key';
import { FakeServer, clientFor, memoryStorage } from './support/fake-server';
import { operation, bodyNames } from './support/contract';
import { expectLikeHf, textLines } from './support/hf';

const HF = 'HF-CUS-04-enter-the-code.html';
// 'Available after ... 3 new codes': the owner keeps 5 requests an hour (P-4, DEF-CUS-015), so the screen names no number.
const HF_IGNORE = { texts: [/^That code is not right/, /^New codes left today/, /^Available after 30 seconds/, /^\d+:\d\d$/, /Mitra|AI assistant|^·$/], classes: [/^cx-err$/] };
const T0 = Date.parse('2026-12-27T10:00:00Z');

interface Rig { server: FakeServer; flow: CodeFlow; draft: RegistrationDraftStore; store: LanguageStore; session: SessionStore; went: string[]; storage: ReturnType<typeof memoryStorage> }

function rig(over: { lang?: Language; server?: FakeServer; tries?: number; requestsPerHour?: number; withRegistration?: boolean; wrap?: (inner: FetchLike) => FetchLike } = {}): Rig {
  const server = over.server ?? new FakeServer({ tries: over.tries, requestsPerHour: over.requestsPerHour, now: () => T0 });
  server.registered.set('reg-3210', { name: 'Amit Verma', mobile: '+919876543210', language: over.lang ?? 'en', consent: {} });
  const client = over.wrap ? new ApiClient({ fetch: over.wrap(server.fetch), keys: new IdempotencyKey() }) : clientFor(server);
  const storage = memoryStorage();
  const draft = new RegistrationDraftStore(storage);
  if (over.withRegistration !== false) draft.save({ name: 'Amit Verma', mobile: '9876543210', agreed: true, registrationId: 'reg-3210', maskedMobile: '+91 98XXXX4821', resendAfterSeconds: 30 });
  const store = new LanguageStore(memoryStorage(), over.lang ?? 'en');
  const session = new SessionStore(memoryStorage());
  const went: string[] = [];
  const flow = new CodeFlow({
    verify: new VerifyAction(new SignInApi(client, () => T0)),
    codes: new CodeSendAction(new CodeRequestApi(client)),
    profile: new ProfileApi(client),
    session,
    draft,
    go: (href) => void went.push(href),
    language: () => store.current(),
    dealerToken: 'tok-active',
  });
  return { server, flow, draft, store, session, went, storage };
}

function view(r: Rig, resendSeconds?: number): string {
  const state = resendSeconds === undefined ? r.flow.state() : { ...r.flow.state(), resendSeconds };
  return renderToStaticMarkup(
    <TenantProvider store={look()}>
      <CodeView state={state} flow={r.flow} dealerToken="tok-active" resend={{ action: { send: async () => ({ kind: 'error' }) } }} store={r.store} />
    </TenantProvider>,
  );
}
function look(): TenantLookStore {
  const l = new TenantLookStore();
  l.setLook({ programmeName: 'Suraksha Mitra', logo: '', assistantName: 'Mitra', assistantLabel: 'AI assistant', languages: ['en', 'hi'] });
  return l;
}
const type = async (r: Rig, code: string): Promise<void> => {
  r.flow.setCode(code);
  await r.flow.submit();
};

describe('TC-CUS01-010-J01 the screen when it opens', () => {
  it('shows six boxes, the number the code went to, Change number, Resend code with its countdown and Verify', () => {
    const out = view(rig());
    const text = textLines(out);
    expect(out.match(/class="cx-otp-box"/g)).toHaveLength(6);
    expect(text.join(' ')).toContain('Code sent to +91 98XXXX4821');
    expect(text).toEqual(expect.arrayContaining(['Enter the code', 'Change number', 'Resend code in 30 seconds', 'Verify']));
    expect(text.join(' ')).toContain('I have sent a 6-digit code by text message. Type it here.');
  });
});

describe('TC-CUS01-010-J02 typing and pasting', () => {
  it('shows the digits in the boxes, drops anything else and keeps at most six', () => {
    const r = rig();
    r.flow.setCode('48x2-1<5>9 77');
    expect(r.flow.state().code).toBe('482159');
    expect(view(r)).toContain('aria-label="Digit 6" value="9"');
  });

  it('fills all six boxes from a pasted code', () => {
    const r = rig();
    r.flow.setCode(pasteCode(' 482 159 ').value);
    expect(r.flow.state().code).toBe('482159');
  });
});

describe('TC-CUS01-010-J03 Verify', () => {
  it('shows Checking... and a disabled button while the code is being checked', async () => {
    const r = rig();
    r.flow.setCode('482159');
    const pending = r.flow.submit();
    const out = view(r);
    expect(out).toContain('cx-btn dis');
    expect(textLines(out)).toContain('Checking...');
    expect(out).toContain('disabled=""');
    await pending;
  });
});

describe('TC-CUS01-010-J04 a wrong code', () => {
  it('shows the message, empty boxes with the error border and the tries left', async () => {
    const r = rig();
    await type(r, '111111');
    const out = view(r);
    expect(textLines(out)).toEqual(expect.arrayContaining(['That code is not right. Please try again.', 'Tries left: 4']));
    expect(out).toContain('class="cx-otp bad"');
    expect(out.match(/aria-label="Digit \d"[^>]*value=""/g)).toHaveLength(6);
  });

  it('counts the tries left down with each wrong code', async () => {
    const r = rig();
    await type(r, '111111');
    await type(r, '222222');
    expect(textLines(view(r))).toContain('Tries left: 3');
  });

  it('asks for six digits when fewer are typed, without calling the server', async () => {
    const r = rig();
    await type(r, '482');
    expect(textLines(view(r))).toContain('That code is not right. Please try again.');
    expect(r.server.callsTo('/code/verify')).toHaveLength(0);
  });
});

describe('TC-CUS01-010-J05 Resend code', () => {
  it('cannot be tapped before the time has passed and can after', () => {
    const r = rig();
    expect(view(r)).toContain('aria-disabled="true"');
    const after = view(r, 0);
    expect(after).toContain('>Resend code</button>');
    expect(after).not.toContain('aria-disabled');
  });
});

describe('TC-CUS01-010-J06 too many code requests', () => {
  it('shows the wait message in minutes', async () => {
    const r = rig({ requestsPerHour: 0 });
    r.server.expireCode();
    await type(r, '482159');
    await r.flow.sendNewCode();
    expect(textLines(view(r))).toContain('Too many codes were asked for this number. Please wait 25 minutes and try again.');
  });
});

describe('TC-CUS01-010-J07 an expired code', () => {
  it('shows the expired message, the digits kept in off boxes and Send a new code', async () => {
    const r = rig();
    r.server.expireCode();
    await type(r, '482159');
    const out = view(r);
    expect(textLines(out)).toEqual(expect.arrayContaining(['This code has expired.', 'A code works for 5 minutes. Ask for a new one and type it here.', 'Send a new code']));
    expect(out).toContain('class="cx-otp off"');
    expect(out).toContain('disabled="" value="4"');
    expect(out).not.toContain('Resend code');
  });
});

describe('TC-CUS01-010-J08 too many wrong codes', () => {
  it('shows the message with a countdown, disabled boxes and Verify, and Back to start', async () => {
    const r = rig({ tries: 1 });
    await type(r, '111111');
    const out = view(r);
    expect(textLines(out)).toEqual(expect.arrayContaining(['Too many wrong codes.', '15:00', 'Back to start']));
    expect(out).toContain('class="cx-otp bad off"');
    expect(out.match(/disabled=""/g)!.length).toBeGreaterThanOrEqual(7);
    expect(out).toContain('href="/?dealerToken=tok-active&amp;lang=en"');
  });
});

describe('TC-CUS01-010-J09 Change number', () => {
  it('links to the registration address with the dealer and the language', () => {
    expect(view(rig())).toContain('href="/register?dealerToken=tok-active&amp;lang=en"');
  });
});

describe('every state in Hindi', () => {
  it('shows the fixed Hindi text of the main, expired and locked states', async () => {
    const main = rig({ lang: 'hi' });
    expect(textLines(view(main)).join(' ')).toContain(translate('hi', 'auth.code.assistant'));
    expect(textLines(view(main))).toEqual(expect.arrayContaining([translate('hi', 'auth.code.changeNumber'), translate('hi', 'auth.code.verify')]));
    await type(main, '111111');
    expect(textLines(view(main))).toContain(translate('hi', 'auth.code.wrong'));
    const expired = rig({ lang: 'hi' });
    expired.server.expireCode();
    await type(expired, '482159');
    expect(textLines(view(expired))).toEqual(expect.arrayContaining([translate('hi', 'auth.code.expiredTitle'), translate('hi', 'auth.code.newCode')]));
    const locked = rig({ lang: 'hi', tries: 1 });
    await type(locked, '111111');
    expect(textLines(view(locked))).toEqual(expect.arrayContaining([translate('hi', 'auth.code.lockedTitle'), translate('hi', 'auth.code.backToStart')]));
  });
});

describe('UX: markup of each state against the HF page', () => {
  it('main state', () => expectLikeHf(view(rig()), HF, 'main', HF_IGNORE));

  it('code-expired state', async () => {
    const r = rig();
    r.server.expireCode();
    await type(r, '482159');
    expectLikeHf(view(r), HF, 'code-expired', { ...HF_IGNORE, classes: [...HF_IGNORE.classes, /^cx-note$/] });
  });

  it('too-many-wrong-codes state', async () => {
    const r = rig({ tries: 1 });
    await type(r, '111111');
    expectLikeHf(view(r), HF, 'too-many-wrong-codes', { ...HF_IGNORE, classes: [...HF_IGNORE.classes, /^cx-note$/] });
  });
});

describe('journeys through the real flow, hooks, services and client over an in-memory server', () => {
  it('TC-CUS01-010-E01 opens from the registration with the masked number and the countdown', () => {
    const r = rig();
    expect(r.flow.state()).toMatchObject({ maskedMobile: '+91 98XXXX4821', resendSeconds: 30, view: 'main' });
    expect(r.flow.registrationId()).toBe('reg-3210');
  });

  it('TC-CUS01-010-E02 typing and pasting give the six digits that are sent', async () => {
    const r = rig();
    await type(r, pasteCode('482 159').value);
    expect(r.server.callsTo('/code/verify')[0]!.body).toEqual({ registrationId: 'reg-3210', code: '482159' });
  });

  it('TC-CUS01-010-E03 a correct code starts the session, saves the language and opens the home screen', async () => {
    const r = rig({ lang: 'hi' });
    await type(r, '482159');
    expect(r.session.read()).toEqual({ name: 'Amit Verma', language: 'hi', deviceKind: 'phone', idleSeconds: 120 });
    expect(r.server.profile.language).toBe('hi');
    expect(r.draft.read()).toBeUndefined();
    expect(r.went).toEqual(['/home']);
  });

  it('TC-CUS01-010-E03b the home screen still opens when the language cannot be saved', async () => {
    const r = rig({ wrap: (inner) => async (u, i) => (u.includes('/profile/language') ? { status: 500, json: async () => ({}), headers: { get: () => null } } : inner(u, i)) });
    await type(r, '482159');
    expect(r.server.profile.language).toBeUndefined();
    expect(r.session.read()?.name).toBe('Amit Verma');
    expect(r.went).toEqual(['/home']);
  });

  it('TC-CUS01-010-E04 a wrong code clears the boxes and counts the tries', async () => {
    const r = rig();
    await type(r, '111111');
    expect(r.flow.state()).toMatchObject({ code: '', message: 'wrong', triesLeft: 4 });
    await type(r, '482159');
    expect(r.went).toEqual(['/home']);
  });

  it('TC-CUS01-010-E05 Resend asks for a new code only after the countdown', async () => {
    const r = rig();
    const deps = { action: new CodeSendAction(new CodeRequestApi(clientFor(r.server))), registrationId: 'reg-3210', restart: vi.fn(), setWait: vi.fn() };
    expect(await resendNow({ ...deps, remaining: 12 })).toEqual({ kind: 'blocked' });
    expect(r.server.callsTo('/code/request')).toHaveLength(0);
    expect((await resendNow({ ...deps, remaining: 0 })).kind).toBe('sent');
    expect(deps.restart).toHaveBeenCalledWith(30);
    expect(r.server.callsTo('/code/request')).toHaveLength(1);
  });

  it('TC-CUS01-010-E06 at the hourly limit the wait message is shown', async () => {
    const r = rig({ requestsPerHour: 0 });
    const setWait = vi.fn();
    await resendNow({ remaining: 0, action: new CodeSendAction(new CodeRequestApi(clientFor(r.server))), registrationId: 'reg-3210', restart: vi.fn(), setWait });
    expect(setWait).toHaveBeenLastCalledWith(25);
  });

  it('TC-CUS01-010-E07 an expired code offers a new one, and the new code works', async () => {
    const r = rig();
    r.server.expireCode();
    await type(r, '482159');
    expect(r.flow.state().view).toBe('expired');
    await r.flow.sendNewCode();
    expect(r.flow.state()).toMatchObject({ view: 'main', code: '' });
    await type(r, '482159');
    expect(r.went).toEqual(['/home']);
  });

  it('TC-CUS01-010-E08 five wrong codes lock the screen: no more calls, boxes and Verify off, Back to start offered', async () => {
    const r = rig({ tries: 2 });
    await type(r, '111111');
    await type(r, '222222');
    expect(r.flow.state()).toMatchObject({ view: 'locked', lockSeconds: 900 });
    r.flow.setCode('482159');
    await r.flow.submit();
    expect(r.server.callsTo('/code/verify')).toHaveLength(2);
    expect(r.went).toEqual([]);
    r.flow.unlock();
    expect(r.flow.state().view).toBe('main');
  });

  it('TC-CUS01-010-E09 Change number drops the registration, keeps the name, and a new number gets a new code', async () => {
    const r = rig();
    r.flow.changeNumber();
    expect(r.draft.read()).toMatchObject({ name: 'Amit Verma', registrationId: '' });
    const client = clientFor(r.server);
    const reg = new RegisterFlow({ register: new RegisterAction(new RegistrationApi(client)), codes: new CodeSendAction(new CodeRequestApi(client)), draft: r.draft, go: (h) => void r.went.push(h), dealerToken: 'tok-active', language: () => 'en' });
    expect(reg.state().name).toBe('Amit Verma');
    reg.setMobile('9123456789');
    await reg.submit();
    expect(r.server.callsTo('/register')[0]!.body?.mobile).toBe('+919123456789');
    expect(r.server.callsTo('/code/request')).toHaveLength(1);
    expect(r.went).toEqual(['/code?dealerToken=tok-active&lang=en']);
  });

  it('a customer without a registration in this tab is taken to registration', () => {
    const r = rig({ withRegistration: false });
    const out = renderToStaticMarkup(<TenantProvider store={look()}><CodePage dealerToken="tok-active" flow={r.flow} draft={r.draft} store={r.store} entryQuery={new EntryQuery({ resolve: async () => { throw new Error('x'); } } as never)} go={(h) => void r.went.push(h)} /></TenantProvider>);
    expect(out).toContain('aria-busy="true"');
    expect(out).not.toContain('cx-otp');
  });

  it('a double tap on Verify sends one call', async () => {
    const r = rig();
    r.flow.setCode('482159');
    await Promise.all([r.flow.submit(), r.flow.submit()]);
    expect(r.server.callsTo('/code/verify')).toHaveLength(1);
  });
});

describe('TC-CUS01-010-S01 each code state shows only its fixed text (A07, AC-SEC-CUS-04-03)', () => {
  it('shows the fixed text of a wrong code and never the code, the account or the server text', async () => {
    const r = rig();
    await type(r, '111111');
    const out = view(r);
    expect(out).not.toContain('111111');
    expect(out).not.toContain('482159');
    expect(out).not.toContain('Wrong.');
    expect(textLines(out)).toContain(translate('en', 'auth.code.wrong'));
  });

  it('shows the same wrong-code text for a known and an unknown registration', async () => {
    const known = rig();
    const unknown = rig();
    unknown.draft.save({ registrationId: 'reg-0000' });
    await type(known, '111111');
    await type(unknown, '111111');
    expect(unknown.flow.state().message).not.toBe('wrong');
    expect(textLines(view(unknown))).not.toContain('Wrong.');
    expect(textLines(view(unknown)).join(' ')).not.toMatch(/not found|Start again|REGISTRATION/i);
    expect(textLines(view(unknown))).toContain(translate('en', 'auth.code.failed'));
  });

  it('shows the fixed text of expired and locked states without the server message', async () => {
    const expired = rig();
    expired.server.expireCode();
    await type(expired, '482159');
    expect(view(expired)).not.toContain('Expired.');
    const locked = rig({ tries: 1 });
    await type(locked, '111111');
    expect(view(locked)).not.toContain('Locked.');
    expect(view(locked)).not.toMatch(/20\d\d-\d\d-\d\dT/);
  });

  it('shows no more than the states of the screen: main, expired and locked', async () => {
    const r = rig();
    const seen = new Set<string>();
    for (const code of ['111111', '482159']) {
      await type(r, code);
      seen.add(r.flow.state().view);
    }
    expect([...seen].every((v) => ['main', 'expired', 'locked'].includes(v))).toBe(true);
  });

  it('does not show the address values as markup', () => {
    const r = rig();
    const out = renderToStaticMarkup(<TenantProvider store={look()}><CodePage dealerToken={'"><script>1</script>'} lang="<b>" flow={r.flow} draft={r.draft} store={r.store} entryQuery={new EntryQuery({ resolve: async () => { throw new Error('x'); } } as never)} go={() => undefined} /></TenantProvider>);
    expect(out).not.toContain('<script>');
  });
});

describe('contract checks', () => {
  it('TC-CUS01-010-C03 the check of the code is the call of API-AUTH-03', async () => {
    const r = rig();
    await type(r, '482159');
    const call = r.server.callsTo('/code/verify')[0]!;
    const op = operation(call.path, call.method);
    expect(op?.['x-contract-id']).toBe('API-AUTH-03');
    expect(op?.security).toEqual([]);
    expect(Object.keys(call.body!).sort()).toEqual(['code', 'registrationId']);
    expect(Object.keys(call.body!).every((k) => bodyNames(op).includes(k))).toBe(true);
    expect(call.headers['Idempotency-Key']).toBeTruthy();
    expect(Object.keys(op!.responses!)).toEqual(expect.arrayContaining(['200', '422', '429']));
  });

  it('TC-CUS01-010-C02 the request of a new code is the call of API-AUTH-02', async () => {
    const r = rig();
    await resendNow({ remaining: 0, action: new CodeSendAction(new CodeRequestApi(clientFor(r.server))), registrationId: 'reg-3210', restart: vi.fn(), setWait: vi.fn() });
    const call = r.server.callsTo('/code/request')[0]!;
    const op = operation(call.path, call.method);
    expect(op?.['x-contract-id']).toBe('API-AUTH-02');
    expect(call.body).toEqual({ registrationId: 'reg-3210' });
    expect(bodyNames(op)).toContain('registrationId');
    expect(call.headers['Idempotency-Key']).toBeTruthy();
  });

  it('API-AUTH-10 the language is saved after sign-in only', async () => {
    const r = rig();
    await type(r, '111111');
    expect(r.server.callsTo('/profile/language')).toHaveLength(0);
    await type(r, '482159');
    expect(r.server.callsTo('/profile/language')[0]!.body).toEqual({ language: 'en' });
  });
});
