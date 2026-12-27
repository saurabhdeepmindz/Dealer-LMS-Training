/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/customer-session.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-005-BE-05
 * @story US-CUS01-005
 * @contract API-AUTH-03
 * @slice 5  @action new  @kind service
 */
import type { IssuedSession, SessionEndTarget } from './session.service.js';

/** What the service needs of SessionService.issue. */
export interface CustomerSessionIssuer {
  issue(input: { tenantId: string; ownerId: string; unitId?: string; audience: string; replacesFamilyId?: string }): Promise<IssuedSession>;
}

/** What the service needs of SessionEnd.end (the one shared way to end a session). */
export interface CustomerSessionEnder {
  end(target: SessionEndTarget, reason: 'sign-out' | 'idle-timeout' | 'absolute-timeout' | 'administrator', actorId?: string): Promise<{ readonly revoked: number; readonly clearCookie: boolean }>;
}

/** What the service needs of SessionCookieWriter. */
export interface CustomerCookieWriter {
  write(res: unknown, value: string, maxAgeSeconds: number): void;
  clear(res: unknown): void;
}

/** The idle and notice seconds of the customer session; read per tenant (settings of EPIC-CUS-02). */
export interface CustomerSessionSettings {
  read(tenantId: string): Promise<{ readonly idleSeconds: number; readonly noticeSeconds: number }>;
}

export interface CustomerSessionDeps {
  readonly sessions: CustomerSessionIssuer;
  readonly ender: CustomerSessionEnder;
  readonly accessCookie: CustomerCookieWriter;
  readonly refreshCookie: CustomerCookieWriter;
  readonly settings: CustomerSessionSettings;
  readonly log?: (line: string) => void;
  /** The audience of the customer routes. Staff tokens use another one, so one never opens the other. */
  readonly audience?: string;
  readonly accessCookieSeconds?: number;
  readonly refreshCookieSeconds?: number;
}

export type CustomerSessionEndReason = 'exit' | 'idle' | 'longest-time' | 'administrator';

export interface CustomerSessionStart {
  readonly sessionId: string;
  readonly familyId: string;
  readonly idleSeconds: number;
  readonly noticeSeconds: number;
}

const REASONS = { exit: 'sign-out', idle: 'idle-timeout', 'longest-time': 'absolute-timeout', administrator: 'administrator' } as const;
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * CustomerSessionService: start, end. The customer session after the code is checked.
 * In plain words: `start` issues a session whose owner is the customer and whose audience is customer-api (a staff token never opens
 * a customer route and the reverse), always a new session and refresh value (an old one no longer works; an earlier family may be
 * named so it is ended), writes the access and refresh values as http-only, secure, same-site cookies, and returns the idle and notice
 * seconds of the tenant. `end` ends the session through the one shared SessionEnd (revoked, off the active list, audited, in one
 * transaction) for the reason exit, idle, longest time or administrator, and clears the cookies on the answer. The log line holds
 * no name, number or id.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-005 | workflow none | frd FR-009.2 | contract API-AUTH-03 | subtask ST-CUS01-005-BE-05
 * @story    US-CUS01-005
 * @subtask  ST-CUS01-005-BE-05
 * @contract API-AUTH-03
 * @ac       AC-US-CUS01-005-01, AC-US-CUS01-005-06
 * @owasp A01 AC-SEC-CUS-04-11
 * @owasp A07 AC-SEC-CUS-04-04
 * @owasp A07 AC-SEC-CUS-04-06
 * @dependencies SessionService.issue (ST-PLT01-010-BE-02); AccessTokenService.issue (ST-PLT01-010-BE-01); SessionCookieWriter (ST-PLT01-010-BE-07); SessionEnd.end (ST-PLT01-010-BE-06); LogMasker.mask (ST-PLT01-011-BE-02)
 */
export class CustomerSessionService {
  private readonly audience: string;
  private readonly accessSeconds: number;
  private readonly refreshSeconds: number;

  constructor(private readonly deps: CustomerSessionDeps) {
    this.audience = deps.audience ?? 'customer-api';
    this.accessSeconds = deps.accessCookieSeconds ?? 900;
    this.refreshSeconds = deps.refreshCookieSeconds ?? 28800;
  }

  async start(input: { tenantId: string; customerId: string; unitId?: string; replacesFamilyId?: string; res: unknown }): Promise<CustomerSessionStart> {
    if (!text(input?.tenantId) || !text(input.customerId)) throw new Error('CustomerSessionService.start: the tenant and the customer are needed');
    const issued = await this.deps.sessions.issue({
      tenantId: input.tenantId, ownerId: input.customerId, audience: this.audience,
      ...(text(input.unitId) ? { unitId: input.unitId } : {}), ...(text(input.replacesFamilyId) ? { replacesFamilyId: input.replacesFamilyId } : {}),
    });
    this.deps.accessCookie.write(input.res, issued.accessToken, this.accessSeconds);
    this.deps.refreshCookie.write(input.res, issued.refreshValue, this.refreshSeconds);
    const settings = await this.deps.settings.read(input.tenantId);
    this.deps.log?.('customer session started');
    return { sessionId: issued.sessionId, familyId: issued.familyId, idleSeconds: settings.idleSeconds, noticeSeconds: settings.noticeSeconds };
  }

  async end(input: { tenantId: string; familyId?: string; ownerId?: string; reason: CustomerSessionEndReason; actorId?: string; res?: unknown }): Promise<{ readonly revoked: number }> {
    const reason = REASONS[input?.reason];
    if (!reason) throw new Error('CustomerSessionService.end: the reason is not on the list');
    if (!text(input.tenantId) || (!text(input.familyId) && !text(input.ownerId))) throw new Error('CustomerSessionService.end: a tenant and a session family or an owner are needed');
    const target: SessionEndTarget = text(input.familyId) ? { tenantId: input.tenantId, familyId: input.familyId } : { tenantId: input.tenantId, ownerId: input.ownerId as string };
    const result = await this.deps.ender.end(target, reason, input.actorId);
    if (input.res !== undefined) {
      this.deps.accessCookie.clear(input.res);
      this.deps.refreshCookie.clear(input.res);
    }
    this.deps.log?.(`customer session ended: ${input.reason}, ${result.revoked} revoked`);
    return { revoked: result.revoked };
  }
}
