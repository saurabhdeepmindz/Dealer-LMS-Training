/**
 * @file    tenant-context.ts
 * @module  Database
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/tenant-context.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-001-BE-09
 * @story   US-PLT01-001
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * TenantContext: run, current, requireTenant. Guarded request: who may do what, and one tenant never sees another. In plain words: Read the tenant with requireTenant(); never take it from a body or URL.
 */

import { AsyncLocalStorage } from 'node:async_hooks';
import { BaseException } from '@libs/common';

/** The tenant (and the unit, when the caller has one) of the request being served. */
export interface TenantScope {
  readonly tenantId: string;
  readonly unitId?: string;
}

const storage = new AsyncLocalStorage<TenantScope>();
const MISSING_MESSAGE = 'The request could not be allowed.';

const refuse = (): never => {
  throw new BaseException('CONTEXT_MISSING', MISSING_MESSAGE, 403);
};

/**
 * TenantContext: run, current, requireTenant. Guarded request: who may do what, and one tenant never sees another.
 * In plain words: Read the tenant with requireTenant(); never take it from a body or URL.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-001 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-001-BE-09
 * @story    US-PLT01-001
 * @subtask  ST-PLT01-001-BE-09
 * @contract none
 * @ac       AC-US-PLT01-001-02
 * @dependencies none (framework only)
 */
export class TenantContext {
  /** Runs `work` with the tenant of the verified caller; the scope lives for this request only (it follows the awaits). */
  run<T>(scope: TenantScope, work: () => T): T {
    if (typeof scope?.tenantId !== 'string' || scope.tenantId.trim() === '') return refuse();
    const own: TenantScope = scope.unitId ? { tenantId: scope.tenantId, unitId: scope.unitId } : { tenantId: scope.tenantId };
    return storage.run(Object.freeze(own), work);
  }

  /** A copy of the current scope, or undefined outside a request. */
  current(): TenantScope | undefined {
    const scope = storage.getStore();
    return scope ? { ...scope } : undefined;
  }

  /** The tenant of the request. There is no other source: never a body, a path or a header. Refuses when none is set. */
  requireTenant(): string {
    return storage.getStore()?.tenantId ?? refuse();
  }
}
