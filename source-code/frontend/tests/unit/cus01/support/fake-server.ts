/**
 * @file    fake-server.ts
 * @module  Frontend
 * @story   US-CUS01-007
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a small in-memory server for the journey tests of the sign-up screens. It answers the customer endpoints as the
 * contract describes (standard envelope, standard errors) and keeps a log of every call, so a test can see what the screens sent.
 */
import { ApiClient, type FetchInit, type FetchLike, type FetchResponse } from '@/lib/api-client';
import { IdempotencyKey } from '@/lib/idempotency-key';
import type { KeyValueStorage } from '@/store/language.store';

export interface Call {
  readonly method: string;
  readonly path: string;
  readonly query: Record<string, string>;
  readonly body: Record<string, unknown> | undefined;
  readonly headers: Record<string, string>;
}

export interface ServerOptions {
  /** The code the server sent by text message. */
  readonly code?: string;
  readonly tries?: number;
  readonly requestsPerHour?: number;
  readonly fullTextWorks?: boolean;
  readonly now?: () => number;
}

const BASE = '/api/customer/v1/auth';
const LOOK = { programmeName: 'Road Mitra', logo: '', assistantName: 'Mitra', assistantLabel: 'AI assistant', languages: ['en', 'hi'] };
const NOTICE = {
  noticeVersion: 'v1',
  language: 'en',
  summary: 'Here is what we keep.',
  choices: [
    { key: 'learningRecord', required: true, label: 'My learning record', text: 'Keep my name, mobile number, progress and scores.' },
    { key: 'messages', required: false, label: 'Messages', text: 'Send me messages about my progress and certificate.' },
    { key: 'improveLessons', required: false, label: 'Improve the lessons', text: 'Use my answers, without my name, to improve the lessons.' },
  ],
  neverKept: 'We keep nothing about children, no Aadhaar number, and no face or voice recordings.',
  fullText: 'What we keep\n\nWhy we keep it\n\nChanging your mind',
};

function reply(status: number, json: unknown, headers: Record<string, string> = {}): FetchResponse {
  return { status, json: async () => json, headers: { get: (n: string) => headers[n] ?? null } };
}
const ok = (data: unknown): FetchResponse => reply(200, { data });
const fail = (status: number, code: string, message: string, fields: Array<{ name: string; message: string }> = [], headers: Record<string, string> = {}): FetchResponse =>
  reply(status, { error: { code, message, requestId: 'req-test', fields } }, headers);

/** The in-memory server; `fetch` is what the ApiClient sends through. */
export class FakeServer {
  readonly calls: Call[] = [];
  readonly registered = new Map<string, { name: string; mobile: string; language: string; consent: unknown }>();
  readonly profile: { language?: string } = {};
  private readonly dealers = new Map([
    ['tok-active', { name: 'Singh Motors, Jaipur', active: true }],
    ['tok-off', { name: 'Closed Motors', active: false }],
  ]);
  private issued = 0;
  private wrong = 0;
  private lockedUntil = 0;
  private expired = false;
  private readonly code: string;
  private readonly tries: number;
  private readonly perHour: number;
  private readonly fullTextWorks: boolean;
  private readonly now: () => number;

  constructor(options: ServerOptions = {}) {
    this.code = options.code ?? '482159';
    this.tries = options.tries ?? 5;
    this.perHour = options.requestsPerHour ?? 3;
    this.fullTextWorks = options.fullTextWorks ?? true;
    this.now = options.now ?? (() => Date.now());
  }

  /** Make the code the server sent old (the 5 minutes passed). */
  expireCode(): void {
    this.expired = true;
  }

  fetch: FetchLike = async (url: string, init: FetchInit) => {
    const [path, qs = ''] = url.split('?');
    const query = Object.fromEntries(new URLSearchParams(qs));
    const body = init.body ? (JSON.parse(init.body) as Record<string, unknown>) : undefined;
    this.calls.push({ method: init.method, path: path!, query, body, headers: init.headers });
    return this.route(init.method, path!, query, body);
  };

  callsTo(path: string): Call[] {
    return this.calls.filter((c) => c.path === `${BASE}${path}`);
  }

  private route(method: string, path: string, query: Record<string, string>, body?: Record<string, unknown>): FetchResponse {
    const key = `${method} ${path.replace(BASE, '')}`;
    switch (key) {
      case 'GET /entry': return this.entry(query);
      case 'POST /register': return this.register(body ?? {});
      case 'POST /code/request': return this.requestCode(body ?? {});
      case 'POST /code/verify': return this.verify(body ?? {});
      case 'GET /consent-notice': return this.fullTextWorks ? ok({ ...NOTICE, language: query.language ?? 'en' }) : fail(503, 'SERVICE_UNAVAILABLE', 'internal detail');
      case 'PATCH /profile/language': this.profile.language = String(body?.language); return ok({ language: body?.language });
      case 'POST /consent/withdraw': return ok({});
      default: return fail(404, 'NOT_FOUND', 'No such address.');
    }
  }

  private entry(query: Record<string, string>): FetchResponse {
    const dealer = this.dealers.get(query.dealerToken ?? '');
    if (!dealer) return fail(404, 'ENTRY_NOT_FOUND', 'This QR code is not valid.');
    return ok({ state: dealer.active ? 'ACTIVE' : 'DEALER_INACTIVE', language: query.language ?? 'en', tenant: LOOK, dealer: { name: dealer.name } });
  }

  private register(body: Record<string, unknown>): FetchResponse {
    const mobile = String(body.mobile ?? '');
    const name = String(body.name ?? '').trim();
    const fields: Array<{ name: string; message: string }> = [];
    if (!name) fields.push({ name: 'name', message: 'Please enter your name.' });
    if (!/^\+91[6-9]\d{9}$/.test(mobile)) fields.push({ name: 'mobile', message: 'Enter a 10-digit mobile number.' });
    if (fields.length) return fail(422, 'VALIDATION_FAILED', 'Check the fields.', fields);
    if (!this.dealers.get(String(body.dealerToken))?.active) return fail(404, 'ENTRY_NOT_FOUND', 'This QR code is not valid.');
    const already = [...this.registered.values()].some((r) => r.mobile === mobile);
    const id = `reg-${mobile.slice(-4)}`;
    this.registered.set(id, { name, mobile, language: String(body.language), consent: body.consent });
    return ok({ registrationId: id, alreadyRegistered: already });
  }

  private requestCode(body: Record<string, unknown>): FetchResponse {
    if (!this.registered.has(String(body.registrationId))) return fail(404, 'REGISTRATION_NOT_FOUND', 'Start again.');
    if (this.issued >= this.perHour) return fail(429, 'RATE_LIMITED', 'Wait.', [], { 'Retry-After': '1500' });
    this.issued += 1;
    this.expired = false;
    return ok({ resendAfterSeconds: 30, maskedMobile: '+91 98XXXX4821' });
  }

  private verify(body: Record<string, unknown>): FetchResponse {
    const reg = this.registered.get(String(body.registrationId));
    if (!reg) return fail(404, 'REGISTRATION_NOT_FOUND', 'Start again.');
    if (this.lockedUntil > this.now()) return fail(423, 'CODE_LOCKED', 'Locked.', [{ name: 'lockedUntil', message: new Date(this.lockedUntil).toISOString() }]);
    if (this.expired) return fail(410, 'CODE_EXPIRED', 'Expired.');
    if (body.code !== this.code) {
      this.wrong += 1;
      if (this.wrong >= this.tries) {
        this.lockedUntil = this.now() + 900_000;
        return fail(423, 'CODE_LOCKED', 'Locked.', [{ name: 'lockedUntil', message: new Date(this.lockedUntil).toISOString() }]);
      }
      return fail(401, 'CODE_WRONG', 'Wrong.', [{ name: 'triesLeft', message: String(this.tries - this.wrong) }]);
    }
    return ok({ customerId: 'cust-1', name: reg.name, language: reg.language, idleSeconds: 120 });
  }
}

/** An ApiClient over the fake server (each with its own idempotency keys). */
export function clientFor(server: FakeServer): ApiClient {
  return new ApiClient({ fetch: server.fetch, keys: new IdempotencyKey() });
}

/** A storage that lives in memory (the tab or the device of a test). */
export function memoryStorage(): KeyValueStorage {
  const m = new Map<string, string>();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v), removeItem: (k) => void m.delete(k) };
}
