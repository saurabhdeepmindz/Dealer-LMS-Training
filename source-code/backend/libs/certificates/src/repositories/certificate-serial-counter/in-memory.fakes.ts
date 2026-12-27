/**
 * @file    in-memory.fakes.ts
 * @module  Certificates
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-09
 * @status  built
 * @since   2026-12-28
 */
import { SerialCounterRepository, assertCounterKey } from './contract.js';

/** In-memory stand-in for the serial counter table (tests and the first run). The same rule as the table: one counter for each tenant and year, added one at a time. */
export class InMemorySerialCounterRepository extends SerialCounterRepository {
  private readonly last = new Map<string, number>();

  override async next(tenantId: string, year: number): Promise<number> {
    assertCounterKey(tenantId, year);
    const key = `${tenantId}|${year}`;
    const value = (this.last.get(key) ?? 0) + 1;
    this.last.set(key, value);
    return value;
  }
}
