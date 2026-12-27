/**
 * @file    database.ts
 * @module  Certificates
 * @description Skeleton made by /prd so that the structure check passes; the repository card builds it.
 * @status  skeleton
 * @since   2026-12-28
 */
import type { SqlRunner } from '@libs/database';
import { SerialCounterRepository, assertCounterKey } from './contract.js';

/** The serial counter table over the platform SQL runner: one statement adds one under the row lock of the unique key; every value is a binding. */
export class DatabaseSerialCounterRepository extends SerialCounterRepository {
  constructor(private readonly db: SqlRunner) {
    super();
  }

  override async next(tenantId: string, year: number): Promise<number> {
    assertCounterKey(tenantId, year);
    const res = await this.db.query<{ last_value: unknown }>(
      'INSERT INTO certificate_serial_counter (tenant_id, year, last_value) VALUES ($1, $2, 1) ON CONFLICT (tenant_id, year) DO UPDATE SET last_value = certificate_serial_counter.last_value + 1 RETURNING last_value',
      [tenantId, year],
    );
    const value = Number(res.rows[0]?.last_value);
    if (!Number.isInteger(value) || value < 1) throw new Error('SerialCounter: the database gave an answer that is not a number from 1');
    return value;
  }
}
