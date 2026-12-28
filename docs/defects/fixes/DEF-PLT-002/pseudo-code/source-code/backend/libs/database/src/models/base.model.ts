// @fix DEF-PLT-002 (proposal C) · pseudo-code
// source-code/backend/libs/database/src/models/base.model.ts
//
// BaseModel extends the ObjectionJS Model.
// $formatDatabaseJson: leave out a field that was never set.
// $beforeInsert: unchanged rule (tenant from the request; another tenant is refused).

// ---- marked code, as tried in a throwaway worktree (not on main) ----
// @fix DEF-PLT-002
/**
 * @file    base.model.ts
 * @module  Database
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/database/src/models/base.model.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-001-BE-10
 * @story   US-PLT01-001
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * BaseModel: forTenant, $beforeInsert. Guarded request: who may do what, and one tenant never sees another. In plain words: Every entity model of the epic extends BaseModel; reads go through forTenant.
 */

import { BaseException } from '@libs/common';
import { Model } from 'objection';
import type { Pojo } from 'objection';
import { TenantContext } from '../tenant-context.js';

/** The part of a query builder that BaseModel needs (kept minimal: no database package is added). */
export interface WhereBuilder {
  where(column: string, value: unknown): unknown;
}

const scope = new TenantContext();
const REFUSED = 'The request could not be allowed.';

/**
 * BaseModel: forTenant, $beforeInsert. Guarded request: who may do what, and one tenant never sees another.
 * In plain words: Every entity model of the epic extends BaseModel; reads go through forTenant.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-001 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-001-BE-10
 * @story    US-PLT01-001
 * @subtask  ST-PLT01-001-BE-10
 * @contract none
 * @ac       AC-US-PLT01-001-02
 * @owasp A01 AC-SEC-PLT-02
 * @dependencies TenantContext.requireTenant
 */
export abstract class BaseModel extends Model {
  /** Column that holds the tenant in every tenant-owned table. */
  static readonly tenantColumn: string = 'tenant_id';
  /** Column of the unit for a table that has one; null for a table without a unit. */
  static readonly unitColumn: string | null = null;

  tenant_id?: string;
  unit_id?: string;

  /** Adds the tenant condition (and the unit condition when the table has a unit column and the caller has a unit). */
  static forTenant<Q extends WhereBuilder>(this: typeof BaseModel, query: Q): Q {
    const tenantId = scope.requireTenant();
    query.where(this.tenantColumn, tenantId);
    const unitId = scope.current()?.unitId;
    if (this.unitColumn && unitId) query.where(this.unitColumn, unitId);
    return query;
  }

  /** Called before an insert: the tenant (and unit) come from the request scope; a row for another tenant is refused. */
  /** A field that was never set is left out of the statement. */
  override $formatDatabaseJson(json: Pojo): Pojo {
    const row = super.$formatDatabaseJson(json);
    for (const key of Object.keys(row)) if (row[key] === undefined) delete row[key];
    return row;
  }

  override $beforeInsert(): void {
    const own = this.constructor as typeof BaseModel;
    const tenantId = scope.requireTenant();
    if (this.tenant_id !== undefined && this.tenant_id !== tenantId) throw new BaseException('CONTEXT_MISMATCH', REFUSED, 403);
    this.tenant_id = tenantId;
    const unitId = scope.current()?.unitId;
    if (own.unitColumn && unitId) this.unit_id = unitId;
  }
}
