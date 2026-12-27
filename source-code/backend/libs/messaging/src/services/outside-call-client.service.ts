/**
 * @file    outside-call-client.service.ts
 * @module  Messaging
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/messaging/src/services/outside-call-client.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-016-BE-01
 * @story   US-PLT01-016
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * OutsideCallClient: call. Outside calls: allowed addresses, time-outs, retries, breaker. In plain words: Every call to a provider goes through call(target, request); target is a name from config, never an address.
 */

import { OutsideCallFailedException } from '../errors/outside-call-failed.exception.js';
import type { OutsideCallFailure } from '../errors/outside-call-failed.exception.js';
import type { AddressAllowList } from '../policies/address-allow-list.policy.js';
import type { RetryPolicy } from '../policies/retry.policy.js';
import type { CircuitBreaker } from './circuit-breaker.service.js';
import type { ConcurrencyCap } from './concurrency-cap.service.js';

export interface OutsideRequest {
  readonly method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  /** A plain path below the configured address (AddressAllowList.urlFor checks it). */
  readonly path?: string;
  readonly headers?: Readonly<Record<string, string>>;
  readonly body?: unknown;
}
export interface OutsideResponse {
  readonly status: number;
  readonly body: unknown;
}
export interface TransportCall {
  readonly url: string;
  readonly method: string;
  readonly headers: Record<string, string>;
  readonly body?: string;
  readonly signal: AbortSignal;
}
/** Sends one call. The real one is `fetchTransport`; a test gives its own. It throws when the provider cannot be reached. */
export type Transport = (call: TransportCall) => Promise<OutsideResponse>;

export interface OutsideCallDependencies {
  readonly allowList: AddressAllowList;
  readonly breaker: CircuitBreaker;
  readonly cap: ConcurrencyCap;
  readonly retry: RetryPolicy;
  readonly transport: Transport;
  /** The time-out of one attempt, from SecurityConfig.retry(). */
  readonly timeoutMs: number;
  /** Waits between attempts; the default is a timer. */
  readonly sleep?: (ms: number) => Promise<void>;
}

class AttemptFailure extends Error {
  constructor(
    readonly reason: OutsideCallFailure,
    /** False when the provider refused our request (4xx): another attempt cannot help and the breaker is not touched. */
    readonly providerUnwell: boolean,
    cause?: unknown,
  ) {
    super('attempt failed', { cause });
  }
}

const FORBIDDEN_HEADERS = new Set(['host', 'content-length']);
const RETRY_STATUS = new Set([408, 429]);

/** The real transport: the global fetch with the abort signal; redirects are not followed (they could leave the allowed host). */
export const fetchTransport: Transport = async (call) => {
  const res = await fetch(call.url, { method: call.method, headers: call.headers, body: call.body, signal: call.signal, redirect: 'error' });
  const text = await res.text();
  const json = (res.headers.get('content-type') ?? '').includes('json');
  return { status: res.status, body: json && text !== '' ? JSON.parse(text) : text };
};

/**
 * OutsideCallClient: call. Outside calls: allowed addresses, time-outs, retries, breaker.
 * In plain words: Every call to a provider goes through call(target, request); target is a name from config, never an
 * address. The name must be in the allow list; the breaker and the cap may refuse at once; each attempt has a
 * time-out; a failed attempt is retried with longer waits up to the stated number; then the failure is
 * OutsideCallFailedException with no provider detail. The place in the cap is always given back.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-016 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-016-BE-01
 * @story    US-PLT01-016
 * @subtask  ST-PLT01-016-BE-01
 * @contract none
 * @ac       AC-US-PLT01-016-02
 * @ac       AC-US-PLT01-016-03
 * @owasp A10 AC-SEC-PLT-61
 * @dependencies AddressAllowList.assertAllowed, CircuitBreaker.allow, ConcurrencyCap.acquire, RetryPolicy.nextDelay, CircuitBreaker.recordFailure
 */
export class OutsideCallClient {
  constructor(private readonly deps: OutsideCallDependencies) {}

  /**
   * OutsideCallClient.call: Outside call times out and fails without internal detail
   * In plain words: returns the provider's answer, or throws a standard failure (never a provider message).
   *
   * @story    US-PLT01-016
   * @subtask  ST-PLT01-016-BE-01
   * @contract none
   * @ac       AC-US-PLT01-016-02
   * @dependencies AddressAllowList.assertAllowed, CircuitBreaker.allow, ConcurrencyCap.acquire, RetryPolicy.nextDelay, CircuitBreaker.recordFailure
   */
  async call(target: string, request: OutsideRequest = {}): Promise<OutsideResponse> {
    const { allowList, breaker, cap } = this.deps;
    const base = allowList.assertAllowed(target);
    const url = request.path === undefined ? base : allowList.urlFor(target, request.path);
    if (!breaker.allow(target)) throw new OutsideCallFailedException('circuit_open');
    if (!cap.acquire(target)) throw new OutsideCallFailedException('busy');
    try {
      return await this.attempts(target, url, request);
    } finally {
      cap.release(target);
    }
  }

  private async attempts(target: string, url: string, request: OutsideRequest): Promise<OutsideResponse> {
    const { breaker, retry } = this.deps;
    const sleep = this.deps.sleep ?? ((ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms)));
    for (let attempt = 1; ; attempt++) {
      try {
        const answer = await this.once(url, request);
        breaker.recordSuccess(target);
        return answer;
      } catch (e) {
        const failure = e instanceof AttemptFailure ? e : new AttemptFailure('failed', true, e);
        if (!failure.providerUnwell) throw new OutsideCallFailedException(failure.reason, failure.cause);
        if (!retry.canRetry(attempt)) {
          breaker.recordFailure(target);
          throw new OutsideCallFailedException(failure.reason, failure.cause);
        }
        await sleep(retry.nextDelay(attempt));
      }
    }
  }

  /** One attempt with its time-out. Anything but a good answer is an AttemptFailure. */
  private async once(url: string, request: OutsideRequest): Promise<OutsideResponse> {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const timeout = new Promise<never>((_, reject) => {
      timer = setTimeout(() => {
        controller.abort();
        reject(new AttemptFailure('timeout', true));
      }, this.deps.timeoutMs);
    });
    try {
      const answer = await Promise.race([this.deps.transport(OutsideCallClient.callOf(url, request, controller.signal)), timeout]);
      if (answer.status >= 500 || RETRY_STATUS.has(answer.status)) throw new AttemptFailure('failed', true);
      if (answer.status >= 400) throw new AttemptFailure('failed', false);
      return answer;
    } catch (e) {
      throw e instanceof AttemptFailure ? e : new AttemptFailure('failed', true, e);
    } finally {
      clearTimeout(timer);
    }
  }

  private static callOf(url: string, request: OutsideRequest, signal: AbortSignal): TransportCall {
    const headers = Object.fromEntries(Object.entries(request.headers ?? {}).filter(([name]) => !FORBIDDEN_HEADERS.has(name.toLowerCase())));
    const body = request.body === undefined ? undefined : typeof request.body === 'string' ? request.body : JSON.stringify(request.body);
    return { url, method: request.method ?? 'GET', headers, body, signal };
  }
}
