/**
 * @file    database.ts
 * @module  Certificates
 * @description Skeleton made by /prd so that the structure check passes; the repository card builds it.
 * @status  built
 * @since   2026-12-28
 * @fix     DEF-PLT-002 (2026-12-29): ObjectionJS on Knex; TenantDatabase binds the tenant. Contract unchanged.
 */
import type { TenantDatabase } from '@libs/database';
import { CertificateSerialCounter } from '../../models/certificate-serial-counter.model.js';
import { SerialCounterRepository, assertCounterKey } from './contract.js';

/** The serial counter table: one statement adds one under the row lock of the unique key; every value is a binding. */
export class DatabaseSerialCounterRepository extends SerialCounterRepository {
  constructor(private readonly db: TenantDatabase) {
    super();
  }

  override async next(tenantId: string, year: number): Promise<number> {
    assertCounterKey(tenantId, year);
    return this.db.run(async (trx) => {
      const rows = await trx(CertificateSerialCounter.tableName)
        .insert({ tenant_id: tenantId, year, last_value: 1 })
        .onConflict(['tenant_id', 'year'])
        .merge({ last_value: trx.raw('certificate_serial_counter.last_value + 1') })
        .returning('last_value');
      const value = Number((rows[0] as { last_value?: unknown } | undefined)?.last_value);
      if (!Number.isInteger(value) || value < 1) throw new Error('SerialCounter: the database gave an answer that is not a number from 1');
      return value;
    });
  }
}
