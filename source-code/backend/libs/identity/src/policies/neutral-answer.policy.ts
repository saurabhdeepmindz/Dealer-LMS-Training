/**
 * @file    neutral-answer.policy.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/policies/neutral-answer.policy.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-009-BE-11
 * @story   US-PLT01-009
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * NeutralAnswerPolicy: respond. Staff sign-in strength: lock-out, passwords, reset link, second step. In plain words: Return the same answer and time for a known and an unknown account on sign-in and reset requests.
 */

import { createHash } from 'node:crypto';
import { BaseException } from '@libs/common';
import type { CachePort } from '@libs/infrastructure';

export type NeutralKind = 'sign-in' | 'reset';

/** What the caller knows about the request. The identifier is the typed account name or e-mail address; it is only ever hashed here. */
export interface NeutralRequest {
  readonly tenantId: string;
  readonly kind: NeutralKind;
  readonly identifier: string;
  readonly source: string;
}

/** What the work found out. The caller sees it; the person who asked never does. */
export interface NeutralWork {
  readonly accountExists: boolean;
  readonly ok: boolean;
}

export interface NeutralAnswer {
  readonly accepted: boolean;
  readonly message: string;
}

/** The numbers come from the settings (SecurityConfig.limits and the staff epic); none is written here. */
export interface NeutralOptions {
  readonly limit: number;
  readonly windowSeconds: number;
  readonly minDurationMs: number;
}

const SIGN_IN_REFUSED = 'The sign-in details are not correct.';
const RESET_ANSWER = 'If the account exists, a message has been sent to it.';
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const sha = (v: string): string => createHash('sha256').update(v.normalize('NFKC').trim().toLowerCase(), 'utf8').digest('hex');
const limited = (): BaseException => new BaseException('RATE_LIMITED', 'Too many attempts. Try again later.', 429);

/**
 * NeutralAnswerPolicy: respond. Staff sign-in strength: lock-out, passwords, reset link, second step.
 * In plain words: Return the same answer and time for a known and an unknown account on sign-in and reset requests.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-009 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-009-BE-11
 * @story    US-PLT01-009
 * @subtask  ST-PLT01-009-BE-11
 * @contract none
 * @ac       AC-US-PLT01-009-03
 * @owasp A07 AC-SEC-PLT-42
 * @dependencies none (framework only)
 */
export class NeutralAnswerPolicy {
  constructor(
    private readonly cache: Pick<CachePort, 'incrementWithExpiry'>,
    private readonly options: () => NeutralOptions,
    private readonly now: () => number,
    private readonly sleep: (ms: number) => Promise<void>,
  ) {}

  /** Limits the request, runs the work, and gives one answer in one time whatever the work found. */
  async respond(request: NeutralRequest, work: () => Promise<NeutralWork>): Promise<NeutralAnswer> {
    if (!text(request?.tenantId) || !text(request.identifier) || !text(request.source) || (request.kind !== 'sign-in' && request.kind !== 'reset')) throw new Error('NeutralAnswerPolicy: the request needs a tenant, a kind, an identifier and a source');
    const o = this.config();
    await this.limit(request, o);
    const started = this.now();
    let found: NeutralWork = { accountExists: false, ok: false };
    try {
      found = await work();
    } catch {
      /* a failure gives the same answer as a wrong proof: it never says whether the account exists */
    }
    const wait = o.minDurationMs - (this.now() - started);
    if (wait > 0) await this.sleep(wait);
    if (request.kind === 'reset') return { accepted: true, message: RESET_ANSWER };
    return found.ok ? { accepted: true, message: 'Signed in.' } : { accepted: false, message: SIGN_IN_REFUSED };
  }

  private async limit(r: NeutralRequest, o: NeutralOptions): Promise<void> {
    const keys = [`neutral:${r.kind}:${r.tenantId}:id:${sha(r.identifier)}`, `neutral:${r.kind}:${r.tenantId}:src:${sha(r.source)}`];
    try {
      for (const key of keys) if ((await this.cache.incrementWithExpiry(key, o.windowSeconds)) > o.limit) throw limited();
    } catch (e) {
      throw e instanceof BaseException ? e : limited();
    }
  }

  private config(): NeutralOptions {
    const o = this.options();
    const whole = (v: unknown): boolean => typeof v === 'number' && Number.isInteger(v) && v >= 1;
    if (!whole(o?.limit) || !whole(o.windowSeconds) || typeof o.minDurationMs !== 'number' || !Number.isInteger(o.minDurationMs) || o.minDurationMs < 0) throw new Error('NeutralAnswerPolicy: the options are not valid');
    return o;
  }
}
