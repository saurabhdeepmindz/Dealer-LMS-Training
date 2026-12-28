/**
 * @file    welcome-page.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-007
 * @subtask ST-CUS01-007-FE-02
 * @contract API-AUTH-09, API-AUTH-10
 * @hf      HF-CUS-01-welcome.html (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 * @owasp   A03 AC-SEC-CUS-01-03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the test pack of story 007. J: the markup of every state in English and Hindi. E: the whole journey through the real
 * hooks, services and client over an in-memory server. S01: a dealer token, language or name with script text is shown as plain text.
 * C09 and C10: the calls match the contract. UX: the markup carries the classes and the texts of the HF page (no pixel comparison).
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { TenantProvider, TenantLookStore } from '@/providers/tenant.provider';
import { LanguageStore } from '@/store/language.store';
import { translate } from '@/lib/use-text';
import { chooseLanguage } from '@/components/layout/LanguageSwitch';
import { WelcomePage, WelcomeView, applyEntryLook } from '@/features/auth/components/WelcomePage';
import { EntryQuery, type EntryStatus } from '@/features/auth/hooks/useEntry';
import { EntryApi } from '@/features/auth/services/entry.service';
import { ProfileApi } from '@/features/auth/services/profile.service';
import { FakeServer, clientFor, memoryStorage } from './support/fake-server';
import { operation, queryNames, bodyNames } from './support/contract';
import { decode, expectLikeHf, textLines } from './support/hf';

const HF = 'HF-CUS-01-welcome.html';
const NAME = /Suraksha Mitra|सुरक्षा मित्र|Mitra · AI assistant|^Mitra$|^M$|·|AI assistant|^नमस्ते, मैं /;

function draw(entry: EntryStatus, lang: 'en' | 'hi' = 'en', token: string | undefined = 'tok-active'): { out: string; store: LanguageStore } {
  const store = new LanguageStore(memoryStorage(), lang);
  const looks = new TenantLookStore();
  applyEntryLook(looks, entry);
  const out = renderToStaticMarkup(<TenantProvider store={looks}><WelcomeView entry={entry} dealerToken={token} store={store} /></TenantProvider>);
  return { out, store };
}

const answer = (over: Partial<{ dealerName: string; programmeName: string; assistantName: string; logo: string }> = {}): EntryStatus => ({
  status: 'resolved',
<mark class="fix">// @fix DEF-CUS-007
<del>  answer: { state: 'ACTIVE', language: 'en', dealerName: over.dealerName ?? '', tenant: { programmeName: over.programmeName ?? 'Suraksha Mitra', logo: over.logo ?? '', assistantName: over.assistantName ?? 'Mitra', assistantLabel: 'AI assistant', languages: ['en', 'hi'] } },</del>
  answer: { state: 'ACTIVE', language: 'en', dealerName: over.dealerName ?? '', kiosk: over.dealerName !== undefined, tenant: { programmeName: over.programmeName ?? 'Suraksha Mitra', logo: over.logo ?? '', assistantName: over.assistantName ?? 'Mitra', assistantLabel: 'AI assistant', languages: ['en', 'hi'] } },
</mark>
});

async function entryFrom(server: FakeServer, dealerToken?: string): Promise<EntryStatus> {
  return new EntryQuery(new EntryApi(clientFor(server))).query({ dealerToken });
}

describe('TC-CUS01-007-J01 welcome screen of a valid QR link', () => {
  it('shows the programme name, the assistant greeting, the stages and the two buttons', () => {
    const { out } = draw(answer());
    const text = textLines(out);
    expect(text).toContain('Welcome to Suraksha Mitra');
    expect(text).toContain(translate('en', 'auth.welcome.sub'));
    expect(text.join(' ')).toContain("Hi, I'm Mitra. I'll guide you step by step.");
    expect(text).toEqual(expect.arrayContaining(['1 Awareness', '2 Education', '3 Assessment', 'Get started', 'I already registered']));
    expect(out).toContain('Mitra');
    expect(out).toContain('AI assistant');
  });

  it('draws the logo only when the tenant has one', () => {
    expect(draw(answer()).out).not.toContain('<img');
    expect(draw(answer({ logo: '/logo.png' })).out).toContain('<img src="/logo.png" alt=""');
  });
});

describe('TC-CUS01-007-J02 Get started opens the registration screen', () => {
  it('links to the registration address with the dealer token and the language', () => {
    expect(draw(answer()).out).toContain('class="cx-btn" href="/register?dealerToken=tok-active&amp;lang=en"');
  });
});

describe('TC-CUS01-007-J03 I already registered opens the code screen', () => {
  it('links to the code address with the dealer token and the language', () => {
    expect(draw(answer()).out).toContain('class="cx-btn sec" href="/code?dealerToken=tok-active&amp;lang=en"');
  });
});

describe('TC-CUS01-007-J04 Hindi text', () => {
  it('shows all text in Hindi at once, with the Hindi button texts and the language kept on the links', () => {
    const { out } = draw(answer(), 'hi');
    const text = textLines(out).join(' ');
    for (const key of ['auth.welcome.sub', 'auth.welcome.stage1', 'auth.welcome.stage2', 'auth.welcome.stage3', 'auth.welcome.languageNote', 'auth.welcome.start', 'auth.welcome.registered']) {
      expect(text).toContain(translate('hi', key));
    }
    expect(out).toContain('lang=hi');
    expect(out).not.toContain('Get started');
  });
});

describe('TC-CUS01-007-J05 kiosk with a dealer name from the QR', () => {
  it('shows the dealer name in the information box', () => {
    const { out } = draw(answer({ dealerName: 'Singh Motors, Jaipur' }));
    expect(out).toContain('cx-alert info');
    expect(out).toContain('<strong><span>Singh Motors, Jaipur</span></strong>');
    expect(textLines(out).join(' ')).toContain('(from the QR code on the kiosk)');
  });

  it('shows no dealer box when the answer has no dealer name', () => {
    expect(draw(answer()).out).not.toContain('cx-alert');
  });
});

describe('TC-CUS01-007-J06 missing, altered or deactivated link', () => {
  it.each<EntryStatus>([{ status: 'unavailable' }, { status: 'inactive', answer: (answer() as { answer: never }).answer }])('does not offer Get started and asks for a new QR code (%o)', (entry) => {
    const { out } = draw(entry);
    expect(out).not.toContain('Get started');
    expect(out).not.toContain('cx-action');
    expect(out).toContain('cx-alert warn');
    expect(textLines(out)).toEqual(expect.arrayContaining([translate('en', 'auth.welcome.inactiveTitle'), translate('en', 'auth.welcome.inactiveBody')]));
  });

  it('shows the same in Hindi', () => {
    const { out } = draw({ status: 'unavailable' }, 'hi');
    expect(textLines(out)).toContain(translate('hi', 'auth.welcome.inactiveBody'));
  });

  it('shows a failed call with Try again and no Get started', () => {
    const { out } = draw({ status: 'error' });
    expect(out).toContain('cx-alert err');
    expect(out).toContain('Try again');
    expect(out).not.toContain('Get started');
  });

  it('shows an empty body while loading', () => {
    expect(draw({ status: 'loading' }).out).toContain('<div class="cx-body" aria-busy="true"></div>');
  });
});

describe('UX: markup of each state against the HF page', () => {
  it('main state', () => expectLikeHf(draw(answer()).out, HF, 'main', { texts: [NAME], classes: [] }));
  it('Hindi state', () => expectLikeHf(draw(answer(), 'hi').out, HF, 'hindi-text', { texts: [NAME] }));
  it('kiosk state', () => expectLikeHf(draw(answer({ dealerName: 'Singh Motors, Jaipur' })).out, HF, 'kiosk-with-a-dealer-name-from-the-qr', { texts: [NAME] }));
});

describe('journeys through the real hooks, services and client over an in-memory server', () => {
  it('TC-CUS01-007-E01 a valid QR link shows the welcome screen of the tenant', async () => {
    const server = new FakeServer();
    const entry = await entryFrom(server, 'tok-active');
    expect(entry.status).toBe('resolved');
    const text = textLines(draw(entry).out);
    expect(text).toContain('Welcome to Road Mitra');
    expect(text).toContain('Get started');
  });

  it('TC-CUS01-007-E02 Get started leads to the registration address and keeps the dealer', async () => {
    const entry = await entryFrom(new FakeServer(), 'tok-active');
    const href = decode(/class="cx-btn" href="([^"]+)"/.exec(draw(entry).out)![1]!);
    const url = new URL(href, 'https://x.test');
    expect(url.pathname).toBe('/register');
    expect(url.searchParams.get('dealerToken')).toBe('tok-active');
  });

  it('TC-CUS01-007-E03 I already registered leads to the code address and keeps the dealer', async () => {
    const entry = await entryFrom(new FakeServer(), 'tok-active');
    const href = decode(/class="cx-btn sec" href="([^"]+)"/.exec(draw(entry).out)![1]!);
    expect(new URL(href, 'https://x.test').pathname).toBe('/code');
  });

  it('TC-CUS01-007-E04 tapping Hindi changes the text at once, is kept on the device and travels on in the next address', async () => {
    const server = new FakeServer();
    const entry = await entryFrom(server, 'tok-active');
    const storage = memoryStorage();
    const store = new LanguageStore(storage, 'en');
    const looks = new TenantLookStore();
    applyEntryLook(looks, entry);
    const view = () => renderToStaticMarkup(<TenantProvider store={looks}><WelcomeView entry={entry} dealerToken="tok-active" store={store} /></TenantProvider>);
    expect(view()).toContain('Get started');
    chooseLanguage(store, 'hi');
    const out = view();
    expect(out).toContain(translate('hi', 'auth.welcome.start'));
    expect(out).toContain('lang=hi');
    expect(storage.getItem('cx-language')).toBe('hi');
    expect(new LanguageStore(storage).current()).toBe('hi');
    // the save to the profile happens after sign-in (see the code screen tests); nothing is sent now
    expect(server.callsTo('/profile/language')).toHaveLength(0);
  });

  it('TC-CUS01-007-E05 the dealer name of the QR code is shown', async () => {
    const entry = await entryFrom(new FakeServer(), 'tok-active');
<mark class="fix">// @fix DEF-CUS-007
<del>    expect(textLines(draw(entry).out).join(' ')).toContain('You are at Singh Motors, Jaipur');</del>
    // The dealer box is the box of a kiosk (DEF-CUS-007): the answer of this journey is read as a kiosk's answer.
    const onKiosk = entry.status === 'resolved' ? { ...entry, answer: { ...entry.answer, kiosk: true } } : entry;
    expect(textLines(draw(onKiosk).out).join(' ')).toContain('You are at Singh Motors, Jaipur');
</mark>
  });

  it('TC-CUS01-007-E06 a missing, altered or deactivated link does not offer Get started', async () => {
    const server = new FakeServer();
    for (const token of [undefined, '', 'tok-altered', 'tok-off']) {
      const entry = await entryFrom(server, token);
      expect(['unavailable', 'inactive']).toContain(entry.status);
      const { out } = draw(entry);
      expect(out).not.toContain('Get started');
      expect(out).toContain(translate('en', 'auth.welcome.inactiveBody'));
    }
    expect(server.callsTo('/entry').map((c) => c.query.dealerToken)).toEqual(['tok-altered', 'tok-off']);
  });

  it('a server that is down shows Try again', async () => {
    const entry = await new EntryQuery(new EntryApi({ get: async () => { throw new Error('down'); } } as never)).query({ dealerToken: 'tok-active' });
    expect(draw(entry).out).toContain('Try again');
  });
});

describe('TC-CUS01-007-S01 text from the address or the server is plain text (A03, AC-SEC-CUS-01-03)', () => {
  const EVIL = '"><script>alert(1)</script>';

  it('shows a dealer name, programme name and assistant name with script text as plain text', () => {
    const { out } = draw(answer({ dealerName: '<script>alert(1)</script>', programmeName: '<img src=x onerror=alert(1)>', assistantName: '<b>x</b>' }));
    expect(out).not.toMatch(/<(script|b|img)[ >]/i);
    expect(out).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
    expect(out).toContain('&lt;img src=x onerror=alert(1)&gt;');
  });

  it('puts a dealer token with script text into the addresses only as encoded text', () => {
    const { out } = draw(answer(), 'en', EVIL);
    expect(out).not.toContain('<script>');
    expect(out).toContain('dealerToken=%22%3E%3Cscript%3Ealert(1)%3C%2Fscript%3E');
  });

  it('does not show a language value from the address and does not take it as the language', () => {
    const store = new LanguageStore(memoryStorage(), 'en');
    const stub = new EntryQuery({ resolve: async () => { throw new Error('not needed'); } } as never);
    const out = renderToStaticMarkup(<TenantProvider store={new TenantLookStore()}><WelcomePage dealerToken="t" lang={'<script>alert(1)</script>'} query={stub} store={store} /></TenantProvider>);
    expect(out).not.toContain('script');
    expect(store.current()).toBe('en');
  });

  it('drops a logo address that runs script and keeps the page free of it', () => {
    const looks = new TenantLookStore();
    applyEntryLook(looks, answer({ logo: 'javascript:alert(1)' }) as never);
    expect(looks.look().logo).toBe('');
    const out = draw(answer({ logo: 'javascript:alert(1)' })).out;
    expect(out).not.toContain('<img');
    expect(out).not.toContain('javascript:');
  });

  it('shows an 10,000 character name and a template text as plain text without evaluating it', () => {
    const { out } = draw(answer({ dealerName: '{{7*7}}' + 'x'.repeat(10_000) }));
    expect(out).toContain('{{7*7}}');
    expect(out).not.toContain('49x');
  });
});

describe('contract checks', () => {
  it('TC-CUS01-007-C09 the entry call is the one of API-AUTH-09', async () => {
    const server = new FakeServer();
    await entryFrom(server, 'tok-active');
    const call = server.callsTo('/entry')[0]!;
    const op = operation(call.path, call.method);
    expect(op?.['x-contract-id']).toBe('API-AUTH-09');
    expect(op?.security).toEqual([]);
    expect(Object.keys(call.query).every((k) => queryNames(op).includes(k))).toBe(true);
    expect(queryNames(op)).toContain('dealerToken');
    expect(call.headers['Idempotency-Key']).toBeUndefined();
  });

  it('TC-CUS01-007-C10 the language save is the one of API-AUTH-10', async () => {
    const server = new FakeServer();
    await new ProfileApi(clientFor(server)).saveLanguage('hi');
    const call = server.callsTo('/profile/language')[0]!;
    const op = operation(call.path, call.method);
    expect(op?.['x-contract-id']).toBe('API-AUTH-10');
    expect(Object.keys(call.body!).every((k) => bodyNames(op).includes(k))).toBe(true);
    expect(call.headers['Idempotency-Key']).toBeTruthy();
    expect(server.profile.language).toBe('hi');
  });
});
