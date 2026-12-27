/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/public-tenant-resolver.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-001-BE-05
 * @story US-CUS01-001
 * @contract all public routes
 * @slice 1  @action new  @kind service
 */
import type { AuditWriter } from '@libs/audit';
import type { SecurityEventEmitter } from '@libs/observability';
import { InvalidDealerTokenException } from '../errors/invalid-dealer-token.exception.js';
import type { DealerTokenPort } from '../ports/dealer-token.port.js';
import type { RegistrationHandle } from './registration-handle.service.js';

/** The part of a line of the written public list that the resolver reads. */
export interface PublicRouteLine {
  readonly method: string;
  readonly path: string;
  readonly tenantFrom?: 'dealerToken' | 'registration' | 'host' | 'header';
}

/** What a public call gives: the tenant, and what the source knew besides. */
export interface PublicTenant {
  readonly tenantId: string;
  readonly dealerId?: string;
  readonly dealerActive?: boolean;
  readonly kioskId?: string;
  readonly handleHash?: string;
}

/** What the resolver reads of a public request: the route and the two places a signed value can come from. */
export interface PublicRequestInput {
  readonly method: string;
  readonly path: string;
  readonly dealerToken?: unknown;
  readonly handle?: unknown;
  /** The tenant the caller already holds, if any; a source that gives another tenant is refused. */
  readonly expectedTenantId?: string;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * PublicTenantResolver: resolve, fromDealerToken, fromRegistrationHandle. Finds the tenant of a call that has no session.
 * In plain words: for a public route the written list (PublicRoutes) names where the tenant comes from: the signed dealer token
 * (checked by the dealer QR class behind DealerTokenPort) or the signed registration handle (RegistrationHandle.open). The tenant
 * is never read from a body, a path or a free header. A value that is missing, changed or of another tenant gives
 * InvalidDealerTokenException and no data, and a security event is raised (a refusal entry is written too when the tenant is
 * known). The platform tenant step then runs the request inside the tenant this gives.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-001 | workflow none | frd FR-009.2 | contract all public routes | subtask ST-CUS01-001-BE-05
 * @story    US-CUS01-001
 * @subtask  ST-CUS01-001-BE-05
 * @contract all public routes
 * @owasp A01 AC-SEC-CUS-01-02; AC-SEC-CUS-02-05
 * @dependencies DealerTokenPort.verify (ST-CUS01-001-BE-06); RegistrationHandle.open (ST-CUS01-003-BE-05); AuditWriter.recordRefusal (ST-PLT01-012-BE-01); SecurityEventEmitter.emit (ST-PLT01-013-BE-01); PublicRoutes (ST-CUS01-001-BE-14); InvalidDealerTokenException (ST-CUS01-001-BE-13)
 */
export class PublicTenantResolver {
  constructor(
    private readonly deps: {
      readonly tokens: DealerTokenPort;
      readonly handles: Pick<RegistrationHandle, 'open'>;
      readonly routes: readonly PublicRouteLine[];
      readonly audit: Pick<AuditWriter, 'recordRefusal'>;
      readonly events: Pick<SecurityEventEmitter, 'emit'>;
    },
  ) {}

  async resolve(input: PublicRequestInput): Promise<PublicTenant> {
    const method = String(input?.method ?? '').toUpperCase();
    const path = String(input?.path ?? '').split(/[?#]/)[0] ?? '';
    const route = this.deps.routes.find((r) => r.method.toUpperCase() === method && r.path === path);
    const route_ = `${method} ${path}`;
    try {
      if (route?.tenantFrom === 'dealerToken') {
        const found = await this.fromDealerToken(input.dealerToken);
        return this.same(found, input.expectedTenantId);
      }
      if (route?.tenantFrom === 'registration') {
        const found = await this.fromRegistrationHandle(input.handle);
        return this.same(found, input.expectedTenantId);
      }
    } catch (error) {
      await this.refuse(route_, input.expectedTenantId);
      throw error instanceof InvalidDealerTokenException ? error : new InvalidDealerTokenException(error);
    }
    await this.refuse(route_, input.expectedTenantId);
    throw new InvalidDealerTokenException();
  }

  async fromDealerToken(token: unknown): Promise<PublicTenant> {
    if (!text(token)) throw new InvalidDealerTokenException();
    let answer;
    try {
      answer = await this.deps.tokens.verify(token);
    } catch (cause) {
      throw new InvalidDealerTokenException(cause);
    }
    if (!answer || !text(answer.tenantId) || !text(answer.dealerId)) throw new InvalidDealerTokenException();
    return { tenantId: answer.tenantId, dealerId: answer.dealerId, dealerActive: answer.dealerActive === true, ...(text(answer.kioskId) ? { kioskId: answer.kioskId } : {}) };
  }

  async fromRegistrationHandle(handle: unknown): Promise<PublicTenant> {
    const opened = await this.deps.handles.open(handle);
    return { tenantId: opened.tenantId, handleHash: opened.hash };
  }

  private same(found: PublicTenant, expected: string | undefined): PublicTenant {
    if (expected !== undefined && found.tenantId !== expected) throw new InvalidDealerTokenException();
    return found;
  }

  /** The security event always; the refusal entry only when the tenant is already known from the session, never from the rejected value. */
  private async refuse(route: string, knownTenant: string | undefined): Promise<void> {
    this.deps.events.emit('invalid_dealer_token', { route, ...(knownTenant ? { tenant: knownTenant } : {}) });
    if (!knownTenant) return;
    try {
      await this.deps.audit.recordRefusal({ what: `${route} refused: the signed value is missing, changed or of another tenant`, actorId: 'public-caller', tenantId: knownTenant });
    } catch {
      // The refusal is already raised as a security event; a failing audit write must not turn it into another error.
    }
  }
}
