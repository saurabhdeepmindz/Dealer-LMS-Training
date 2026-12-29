/**
 * @file    in-memory.fakes.ts
 * @module  Identity
 * @story   US-CUS01-002
 * @subtask ST-CUS01-002-BE-16
 * @status  built
 * @since   2026-12-30
 * @fix     DEF-PLT-013
 *
 * In plain words: an in-memory ConsentEventRepository for tests of the classes that use it.
 */
import type { ConsentEventRow } from '../../models/consent-event.model.js';
import type { ConsentOwner } from '../consent-record/contract.js';
import { ConsentEventRepository } from './contract.js';

export class InMemoryConsentEventRepository extends ConsentEventRepository {
  readonly rows: ConsentEventRow[] = [];

  override async append(tenantId: string, rows: readonly ConsentEventRow[]): Promise<void> {
    for (const r of rows) if (r.tenant_id !== tenantId) throw new Error('ConsentEvent: a row for another tenant is refused');
    this.rows.push(...rows.map((r) => ({ ...r })));
  }

  override async findByOwner(tenantId: string, owner: ConsentOwner): Promise<ConsentEventRow[]> {
    return this.rows.filter((r) => r.tenant_id === tenantId && ('customerId' in owner ? r.customer_id === owner.customerId : r.registration_id === owner.registrationId));
  }
}
