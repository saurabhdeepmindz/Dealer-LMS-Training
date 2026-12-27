/**
 * @file    audit-context-builder.service.ts
 * @module  Audit
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/audit/src/services/audit-context-builder.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-012-BE-02
 * @story   US-PLT01-012
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * AuditContextBuilder: fromRequest. Audit: tamper-evident entries. In plain words: Used by AuditWriter and AuditInterceptor.
 */

/** The verified caller that RouteGuard puts on the request. */
export interface RequestCaller {
  readonly userId?: unknown;
  readonly tenantId?: unknown;
  readonly unitId?: unknown;
}

export interface AuditContext {
  readonly actorId: string;
  readonly tenantId: string;
  readonly unitId?: string;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * AuditContextBuilder: fromRequest. Audit: tamper-evident entries.
 * In plain words: Used by AuditWriter and AuditInterceptor.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-012 | workflow none | frd FR-009.4 | contract none | subtask ST-PLT01-012-BE-02
 * @story    US-PLT01-012
 * @subtask  ST-PLT01-012-BE-02
 * @contract none
 * @ac       AC-US-PLT01-012-02
 * @dependencies none (framework only)
 */
export class AuditContextBuilder {
  /**
   * Who and which tenant: from the verified caller (`request.caller`); never from the body, query, path or headers.
   * Values given by the platform code win (a failed sign-in has no caller; a system job acts as "system").
   */
  fromRequest(request?: { caller?: RequestCaller }, explicit: Partial<AuditContext> = {}): AuditContext {
    const caller = request?.caller;
    const actorId = text(explicit.actorId) ? explicit.actorId : caller?.userId;
    const tenantId = text(explicit.tenantId) ? explicit.tenantId : caller?.tenantId;
    const unitId = text(explicit.unitId) ? explicit.unitId : caller?.unitId;
    if (!text(actorId)) throw new Error('AuditContextBuilder: who did it is not known');
    if (!text(tenantId)) throw new Error('AuditContextBuilder: the tenant is not known');
    return { actorId, tenantId, ...(text(unitId) ? { unitId } : {}) };
  }
}
