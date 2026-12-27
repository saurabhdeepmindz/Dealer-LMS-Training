/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/lib/api-client.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-007-FE-12
 * @story US-CUS01-007
 * @contract none
 * @slice 7  @action new  @kind lib
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

import { IdempotencyKey, idempotencyKey } from '@/lib/idempotency-key';
import { handleSessionEnded } from '@/lib/session-expired-handler';
import { getSessionExpiredHandler } from '@/lib/session-expired-handler';

export interface FetchInit {
  method: string;
  headers: Record<string, string>;
  body?: string;
  credentials: 'include';
}
export interface FetchResponse {
  readonly status: number;
  json(): Promise<unknown>;
  readonly headers?: { get(name: string): string | null };
}
export type FetchLike = (url: string, init: FetchInit) => Promise<FetchResponse>;

/** The standard failure of the platform: a fixed code, a plain message and, for a field problem, the fields. */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
    readonly fields: ReadonlyArray<{ readonly name: string; readonly message: string }> = [],
    readonly requestId?: string,
    readonly retryAfterSeconds?: number,
  ) {
    super(message);
    this.name = 'ApiError';
  }

  /** The message of a field of a 422 answer (or a value carried as a field, such as triesLeft). */
  fieldMessage(name: string): string | undefined {
    return this.fields.find((f) => f.name === name)?.message;
  }
}

export interface ApiClientOptions {
  fetch?: FetchLike;
  baseUrl?: string;
  keys?: Pick<IdempotencyKey, 'create' | 'release'>;
  /** Called when the session is over (EPIC-CUS-02 owns what happens next). */
  onSessionEnded?: () => void;
}

const REFRESH = '/api/customer/v1/auth/token/refresh';
const NO_RENEW = ['/auth/code/', '/auth/register', '/auth/token/refresh', '/auth/entry', '/auth/consent-notice'];

function parseFields(value: unknown): ApiError['fields'] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((f: unknown) => {
    const row = f as { name?: unknown; field?: unknown; message?: unknown };
    const name = typeof row?.name === 'string' ? row.name : typeof row?.field === 'string' ? row.field : null;
    return name !== null && typeof row?.message === 'string' ? [{ name, message: row.message }] : [];
  });
}

/**
 * Class RTM: ST-CUS01-007-FE-12 | US-CUS01-007 | none | criteria none of its own (platform controls apply)
 * @class ApiClient
 * In plain words: A small shared helper of the front end. Others use it: The only HTTP client; adds the Idempotency-Key, renews the token (API-AUTH-04) and hands a 401 to the session-ended handler (EPIC-CUS-02).
 * @dependencies IdempotencyKey.create (ST-CUS01-007-FE-13)
 */
export class ApiClient {
  private readonly send: FetchLike;
  private readonly baseUrl: string;
  private readonly keys: Pick<IdempotencyKey, 'create' | 'release'>;
  private readonly onSessionEnded: () => void;

  constructor(options: ApiClientOptions = {}) {
    this.send = options.fetch ?? ((url, init) => globalThis.fetch(url, init) as unknown as Promise<FetchResponse>);
    this.baseUrl = options.baseUrl ?? '';
    this.keys = options.keys ?? idempotencyKey;
    this.onSessionEnded = options.onSessionEnded ?? (() => undefined);
  }

  /** ApiClient.get: cookies are sent, a standard error becomes an ApiError, a lost session goes to the session-ended handler. */
  get<T = unknown>(path: string, query?: Record<string, string>): Promise<T> {
    return this.request<T>('GET', path + this.queryString(query));
  }

  /** ApiClient.post: the Idempotency-Key of the action is added (kept until the answer), cookies are sent, errors are mapped. */
  post<T = unknown>(path: string, body?: unknown, action?: string): Promise<T> {
    return this.request<T>('POST', path, body, action);
  }

  put<T = unknown>(path: string, body?: unknown, action?: string): Promise<T> {
    return this.request<T>('PUT', path, body, action);
  }

  /** A PUT that carries a key made earlier (a queued step keeps its own key so the server saves it once, however often it is sent). */
  putWithKey<T = unknown>(path: string, body: unknown, key: string): Promise<T> {
    return this.request<T>('PUT', path, body, undefined, false, key);
  }

  patch<T = unknown>(path: string, body?: unknown, action?: string): Promise<T> {
    return this.request<T>('PATCH', path, body, action);
  }

  private async request<T>(method: string, path: string, body?: unknown, action?: string, renewed = false, fixedKey?: string): Promise<T> {
    const name = action ?? `${method} ${path}`;
    const write = method !== 'GET';
    const headers: Record<string, string> = { Accept: 'application/json' };
    if (write) headers['Content-Type'] = 'application/json';
    if (write) headers['Idempotency-Key'] = fixedKey ?? this.keys.create(name);
    const init: FetchInit = { method, headers, credentials: 'include' };
    if (write && body !== undefined) init.body = JSON.stringify(body);
    let res: FetchResponse;
    try {
      res = await this.send(this.baseUrl + path, init);
    } catch {
      throw new ApiError(0, 'NETWORK_ERROR', 'The network is not available.');
    }
    if (write && fixedKey === undefined) this.keys.release(name);
    if (res.status >= 200 && res.status < 300) return this.unwrap<T>(res);
    const error = await this.toError(res);
    if (res.status === 401 && this.canRenew(error, path)) return this.renewAndRepeat<T>(method, path, body, action, renewed, error, fixedKey);
    throw error;
  }

  private async renewAndRepeat<T>(method: string, path: string, body: unknown, action: string | undefined, renewed: boolean, first: ApiError, fixedKey?: string): Promise<T> {
    if (!renewed) {
      try {
        await this.request<unknown>('POST', REFRESH, undefined, 'refresh', true);
        return await this.request<T>(method, path, body, action, true, fixedKey);
      } catch (e) {
        if (e instanceof ApiError && e.status !== 401) throw e;
      }
    }
    this.onSessionEnded();
    throw first;
  }

  private canRenew(error: ApiError, path: string): boolean {
    return !error.code.startsWith('CODE_') && !NO_RENEW.some((p) => path.includes(p));
  }

  private async unwrap<T>(res: FetchResponse): Promise<T> {
    if (res.status === 204) return undefined as T;
    const json = (await res.json()) as { data?: unknown } | null;
    return (json && typeof json === 'object' && 'data' in json ? json.data : json) as T;
  }

  private async toError(res: FetchResponse): Promise<ApiError> {
    const header = Number(res.headers?.get('Retry-After'));
    const retry = Number.isFinite(header) && header > 0 ? Math.ceil(header) : undefined;
    try {
      const e = ((await res.json()) as { error?: Record<string, unknown> })?.error;
      if (e && typeof e.code === 'string' && typeof e.message === 'string') {
        return new ApiError(res.status, e.code, e.message, parseFields(e.fields), typeof e.requestId === 'string' ? e.requestId : undefined, retry);
      }
    } catch {
      // not the standard body: fall through to the fixed answer
    }
    return new ApiError(res.status, 'UNEXPECTED_ANSWER', 'The server could not answer. Please try again.', [], undefined, retry);
  }

  private queryString(query?: Record<string, string>): string {
    const parts = Object.entries(query ?? {}).map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`);
    return parts.length ? `?${parts.join('&')}` : '';
  }
}

let shared: ApiClient | null = null;
/** The one client of the running screens (made when first needed, so nothing is called at import). */
export function getApiClient(): ApiClient {
  shared ??= new ApiClient({ onSessionEnded: () => getSessionExpiredHandler().handle() });
  return shared;
}
