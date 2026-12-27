/**
 * @file    rls-session.service.ts
 * @module  Database
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/services/rls-session.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-001-BE-11
 * @story   US-PLT01-001
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * RlsSession: bind. Guarded request: who may do what, and one tenant never sees another. In plain words: Used inside TransactionHelper; epics do not call it.
 */

/** The part of a database transaction that RlsSession needs. */
export interface SqlTransaction {
  raw(sql: string, bindings: readonly unknown[]): Promise<unknown>;
}

/** What RlsSession needs from TenantContext (structural). */
export interface ScopeReader {
  requireTenant(): string;
  current(): { tenantId: string; unitId?: string } | undefined;
}

const BIND_SQL = "select set_config('app.tenant_id', ?, true), set_config('app.unit_id', ?, true)";

/**
 * RlsSession: bind. Guarded request: who may do what, and one tenant never sees another.
 * In plain words: Used inside TransactionHelper; epics do not call it.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-001 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-001-BE-11
 * @story    US-PLT01-001
 * @subtask  ST-PLT01-001-BE-11
 * @contract none
 * @ac       AC-US-PLT01-001-02
 * @dependencies TenantContext.current
 */
export class RlsSession {
  constructor(private readonly scope: ScopeReader) {}

  /**
   * Call at the start of each transaction. The tenant and unit are set for this transaction only (is_local = true),
   * from the request scope, as bindings; a query that forgot the tenant condition still meets the row-level policy.
   */
  async bind(trx: SqlTransaction): Promise<void> {
    const tenantId = this.scope.requireTenant();
    const unitId = this.scope.current()?.unitId ?? '';
    await trx.raw(BIND_SQL, [tenantId, unitId]);
  }
}
