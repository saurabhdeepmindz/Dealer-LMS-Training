/**
 * @file    consent-page.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-009
 * @subtask ST-CUS01-009-FE-02
 * @contract API-AUTH-08
 * @hf      HF-CUS-03-consent.html (states: main, hindi-text, full-text-failed-to-load)
 * @owasp   A03 AC-SEC-CUS-03-06
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the test pack of story 009. J: the markup of every state in English and Hindi. E: the journeys through the real
 * hook, services and client over an in-memory server. S01: consent text with markup is plain text. C08: the notice call matches the
 * contract. UX: markup against the HF page (no pixel comparison).
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { TenantProvider, TenantLookStore } from '@/providers/tenant.provider';
import { LanguageStore } from '@/store/language.store';
import { RegistrationDraftStore } from '@/store/registration-draft.store';
import { translate } from '@/lib/use-text';
import { ConsentView, ConsentPage, leaveConsent } from '@/features/auth/components/ConsentPage';
import { loadFullText } from '@/features/auth/components/FullTextPanel';
import { RegisterFlow } from '@/features/auth/components/RegisterPage';
import { ConsentNoticeQuery, type ConsentNoticeState } from '@/features/auth/hooks/useConsentNotice';
import { RegisterAction } from '@/features/auth/hooks/useRegister';
import { CodeSendAction } from '@/features/auth/hooks/useRequestCode';
import { ConsentApi } from '@/features/auth/services/consent.service';
import { RegistrationApi } from '@/features/auth/services/registration.service';
import { CodeRequestApi } from '@/features/auth/services/code-request.service';
import type { Language } from '@/features/auth/types/auth.types';
import { FakeServer, clientFor, memoryStorage } from './support/fake-server';
import { operation, queryNames } from './support/contract';
import { expectLikeHf, textLines } from './support/hf';
import type { ChoiceValues } from '@/features/auth/components/ConsentChoices';
import type { PanelState } from '@/features/auth/components/FullTextPanel';

const HF = 'HF-CUS-03-consent.html';
const HF_IGNORE = { texts: [/^Sample content/, /^(What we keep|Why we keep it|Learning from the programme|Changing your mind)$/, /^(We keep your name|To run the programme|If you agree|You can withdraw)/, /Mitra|AI assistant|^·$/], classes: [/^ft$/] };

interface Rig { server: FakeServer; draft: RegistrationDraftStore; store: LanguageStore; state: ConsentNoticeState; api: ConsentApi }

async function rig(lang: Language = 'en', server = new FakeServer(), draftStorage = memoryStorage()): Promise<Rig> {
  const api = new ConsentApi(clientFor(server));
  const state = await new ConsentNoticeQuery(api).query(lang);
  return { server, draft: new RegistrationDraftStore(draftStorage), store: new LanguageStore(memoryStorage(), lang), state, api };
}
const values = (r: Rig): ChoiceValues => ({ messages: r.draft.read()?.messages ?? true, improveLessons: r.draft.read()?.improveLessons ?? false });
function view(r: Rig, over: { state?: ConsentNoticeState; values?: ChoiceValues; panel?: PanelState } = {}): string {
  return renderToStaticMarkup(
    <TenantProvider store={new TenantLookStore()}>
      <ConsentView state={over.state ?? r.state} values={over.values ?? values(r)} dealerToken="tok-active" api={r.api} panelInitial={over.panel} draft={r.draft} store={r.store} />
    </TenantProvider>,
  );
}
const loaded = (over: Record<string, unknown> = {}): ConsentNoticeState => ({
  status: 'loaded',
  notice: { noticeVersion: 'v1', language: 'en', summary: 'Short.', choices: [{ key: 'learningRecord', required: true, label: 'Record', text: 'r' }, { key: 'messages', required: false, label: 'Messages', text: 'm' }, { key: 'improveLessons', required: false, label: 'Improve', text: 'i' }], neverKept: 'Never.', fullText: 'Full.', ...over },
});

describe('TC-CUS01-009-J01 the screen when it opens', () => {
  it('shows the summary, the three choices, the never-kept note, the full text link and Back to registration', async () => {
    const out = view(await rig());
    const text = textLines(out);
    expect(text).toEqual(expect.arrayContaining(['What you agree to', 'My learning record', 'Messages', 'Improve the lessons', 'Read the full text', 'Back to registration']));
    expect(text.join(' ')).toContain('Here is what we keep and why, in a few lines.');
    expect(text.join(' ')).toContain('We keep nothing about children, no Aadhaar number, and no face or voice recordings.');
    expect(out.match(/type="checkbox"/g)).toHaveLength(3);
  });

  it('shows an empty body while the notice loads', async () => {
    expect(view(await rig(), { state: { status: 'loading' } })).toContain('aria-busy="true"');
  });
});

describe('TC-CUS01-009-J02 the learning record', () => {
  it('is ticked, marked as needed and locked', async () => {
    const out = view(await rig());
    const box = /<input[^>]*name="learningRecord"[^>]*>/.exec(out)![0];
    expect(box).toContain('checked=""');
    expect(box).toContain('disabled=""');
    expect(textLines(out)).toContain('· needed for the programme');
  });
});

describe('TC-CUS01-009-J03 Messages and Improve the lessons', () => {
  it('show the values kept, and either or both may be unticked', async () => {
    const r = await rig();
    const out = view(r, { values: { messages: false, improveLessons: false } });
    expect(out).not.toMatch(/name="messages"[^>]*checked=""/);
    expect(out).not.toMatch(/name="improveLessons"[^>]*checked=""/);
    expect(view(r, { values: { messages: true, improveLessons: true } })).toMatch(/name="improveLessons"[^>]*checked=""/);
  });
});

describe('TC-CUS01-009-J04 and J05 the notes', () => {
  it('TC-CUS01-009-J04 says nothing is kept about children, identity numbers or recordings', async () => {
    expect(textLines(view(await rig())).join(' ')).toMatch(/nothing about children, no Aadhaar number, and no face or voice recordings/);
  });

  it('TC-CUS01-009-J05 says the choices can be changed later from the menu', async () => {
    expect(textLines(view(await rig()))).toContain(translate('en', 'auth.consent.changeLater'));
  });
});

describe('TC-CUS01-009-J06 Back to registration', () => {
  it('links back to the registration address with the dealer and the language', async () => {
    expect(view(await rig())).toContain('class="cx-btn" href="/register?dealerToken=tok-active&amp;lang=en"');
  });

  it('keeps the choices in the draft when the customer leaves', async () => {
    const r = await rig();
    leaveConsent(r.draft, { messages: false, improveLessons: true });
    expect(r.draft.read()).toMatchObject({ messages: false, improveLessons: true });
  });
});

describe('TC-CUS01-009-J07 Hindi', () => {
  it('shows the summary, choices, note and the link in Hindi', async () => {
    const r = await rig('hi');
    const text = textLines(view(r)).join(' ');
    for (const key of ['auth.consent.title', 'auth.consent.readFull', 'auth.consent.back', 'auth.consent.needed', 'auth.consent.changeLater']) expect(text).toContain(translate('hi', key));
    expect(text).toContain('मेरा सीखने का रिकॉर्ड');
    expect(text).toContain('हम बच्चों के बारे में कुछ नहीं रखते');
    expect(text).not.toContain('What you agree to');
  });
});

describe('TC-CUS01-009-J08 the full text cannot be loaded', () => {
  it('shows the message and Try again while the summary and the choices stay on the screen', async () => {
    const out = view(await rig(), { panel: { status: 'failed' } });
    const text = textLines(out);
    expect(text).toEqual(expect.arrayContaining(['The full text did not load.', 'Check your signal and try again. The short version above still applies.', 'Try again', 'Back to registration']));
    expect(out.match(/type="checkbox"/g)).toHaveLength(3);
    expect(text.join(' ')).toContain('Here is what we keep and why');
  });

  it('shows the screen failure with Try again when the notice itself cannot load', async () => {
    const out = view(await rig(), { state: { status: 'failed' } });
    expect(textLines(out)).toEqual(expect.arrayContaining([translate('en', 'auth.consent.loadFailed'), 'Try again', 'Back to registration']));
    expect(out).not.toContain('type="checkbox"');
  });
});

describe('UX: markup of each state against the HF page', () => {
  it('main state', async () => expectLikeHf(view(await rig()), HF, 'main', HF_IGNORE));
  it('Hindi state', async () => expectLikeHf(view(await rig('hi')), HF, 'hindi-text', HF_IGNORE));
  it('full-text-failed state', async () => expectLikeHf(view(await rig(), { panel: { status: 'failed' } }), HF, 'full-text-failed-to-load', HF_IGNORE));
});

describe('journeys through the real hook, services and client over an in-memory server', () => {
  it('TC-CUS01-009-E01 the notice is asked for in the chosen language and shown', async () => {
    const r = await rig();
    expect(r.server.callsTo('/consent-notice')[0]!.query).toEqual({ language: 'en' });
    expect(r.state.status).toBe('loaded');
  });

  it('TC-CUS01-009-E02 the learning record cannot be unticked', async () => {
    const r = await rig();
    expect(/<input[^>]*name="learningRecord"[^>]*>/.exec(view(r))![0]).toContain('disabled=""');
  });

  it('TC-CUS01-009-E03 a choice that is changed is kept and goes to the server with the registration', async () => {
    const storage = memoryStorage();
    const r = await rig('en', new FakeServer(), storage);
    r.draft.save({ messages: false, improveLessons: true });
    const client = clientFor(r.server);
    const flow = new RegisterFlow({ register: new RegisterAction(new RegistrationApi(client)), codes: new CodeSendAction(new CodeRequestApi(client)), draft: new RegistrationDraftStore(storage), go: () => undefined, dealerToken: 'tok-active', language: () => 'en' });
    flow.setName('Amit Verma');
    flow.setMobile('9876543210');
    flow.setAgreed(true);
    await flow.submit();
    expect(r.server.callsTo('/register')[0]!.body).toMatchObject({ consent: { learningRecord: true, messages: false, improveLessons: true } });
  });

  it('TC-CUS01-009-E04 and TC-CUS01-009-E05 the notes of the server and of the screen are shown', async () => {
    const text = textLines(view(await rig())).join(' ');
    expect(text).toContain('no face or voice recordings');
    expect(text).toContain('You can change these choices later from the menu.');
  });

  it('TC-CUS01-009-E06 going back keeps the choices and the registration screen finds them again', async () => {
    const storage = memoryStorage();
    const r = await rig('en', new FakeServer(), storage);
    leaveConsent(r.draft, { messages: false, improveLessons: true });
    expect(new RegistrationDraftStore(storage).read()).toMatchObject({ messages: false, improveLessons: true });
  });

  it('TC-CUS01-009-E07 in Hindi the notice is asked for in Hindi and shown in Hindi', async () => {
    const r = await rig('hi');
    expect(r.server.callsTo('/consent-notice')[0]!.query).toEqual({ language: 'hi' });
    expect(textLines(view(r)).join(' ')).toContain('संदेश');
  });

  it('TC-CUS01-009-E08 a full text that cannot be loaded gives the failed state, and a second try can work', async () => {
    const server = new FakeServer();
    let calls = 0;
    const api = new ConsentApi({
      get: async (path: string, query?: Record<string, string>) => {
        calls += 1;
        if (calls === 2) throw new Error('offline');
        return clientFor(server).get(path, query);
      },
      post: vi.fn(),
    } as never);
    const state = await new ConsentNoticeQuery(api).query('en');
    expect(state.status).toBe('loaded');
    expect(await loadFullText(api, 'en')).toEqual({ status: 'failed' });
    expect((await loadFullText(api, 'en')).status).toBe('open');
  });
});

describe('TC-CUS01-009-S01 consent text with markup is plain text (A03, AC-SEC-CUS-03-06)', () => {
  const EVIL = '<script>alert(1)</script><img src=x onerror=alert(1)>';

  it('shows the summary, labels, texts and the never-kept note as plain text', async () => {
    const r = await rig();
    const state = loaded({ summary: EVIL, neverKept: EVIL, choices: [{ key: 'learningRecord', required: true, label: EVIL, text: EVIL }, { key: 'messages', required: false, label: EVIL, text: EVIL }, { key: 'improveLessons', required: false, label: EVIL, text: EVIL }] });
    const out = view(r, { state });
    expect(out).not.toMatch(/<(script|img)[ >]/i);
    expect(out).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
  });

  it('shows a full text with markup as plain text', async () => {
    const out = view(await rig(), { panel: { status: 'open', text: EVIL } });
    expect(out).not.toMatch(/<(script|img)[ >]/i);
  });

  it('cleans hidden direction characters from the text before it is shown and drops a choice it does not know', async () => {
    const server = new FakeServer();
    const api = new ConsentApi({ get: async () => ({ noticeVersion: 'v', language: 'en', summary: 'a\u202eb', neverKept: 'n', fullText: 'f', choices: [{ key: 'rogue', required: true, label: 'x', text: 'y' }] }), post: vi.fn() } as never);
    const state = await new ConsentNoticeQuery(api).query('en');
    expect(state).toMatchObject({ status: 'loaded', notice: { summary: 'ab' } });
    expect(server.calls).toHaveLength(0);
    const out = view(await rig(), { state });
    expect(out).not.toContain('rogue');
    expect(out.match(/type="checkbox"/g) ?? []).toHaveLength(0);
  });

  it('does not show the dealer token or the language of the address as markup', () => {
    const out = renderToStaticMarkup(<TenantProvider store={new TenantLookStore()}><ConsentPage dealerToken={'"><script>1</script>'} lang="<b>" query={new ConsentNoticeQuery({ notice: async () => { throw new Error('x'); } } as never)} /></TenantProvider>);
    expect(out).not.toContain('<script>');
  });
});

describe('TC-CUS01-009-C08 the notice call is the one of API-AUTH-08', () => {
  it('uses the address, the method and the query of the contract, public and without an Idempotency-Key', async () => {
    const r = await rig();
    const call = r.server.callsTo('/consent-notice')[0]!;
    const op = operation(call.path, call.method);
    expect(op?.['x-contract-id']).toBe('API-AUTH-08');
    expect(op?.security).toEqual([]);
    expect(Object.keys(call.query).every((k) => queryNames(op).includes(k))).toBe(true);
    expect(call.headers['Idempotency-Key']).toBeUndefined();
  });

  it('refuses an answer without the fields of the notice', async () => {
    const state = await new ConsentNoticeQuery(new ConsentApi({ get: async () => ({ summary: 's' }), post: vi.fn() } as never)).query('en');
    expect(state).toEqual({ status: 'failed' });
  });
});
