/**
 * @file    in-memory.fakes.ts
 * @module  Identity
 * @story   US-PLT01-009
 * @subtask ST-PLT01-009-BE-10
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a test double of SecondStepSecretRepository that keeps the enrolments in memory (same promises as the database).
 */
import { SecondStepSecretRepository } from './contract.js';
import type { SecondStepSecret } from './contract.js';

export class InMemorySecondStepSecretRepository extends SecondStepSecretRepository {
  readonly rows = new Map<string, SecondStepSecret>();

  /** Test helper: enrols an account. */
  seed(row: SecondStepSecret): void {
    this.rows.set(`${row.tenantId}|${row.accountId}`, row);
  }

  override async find(tenantId: string, accountId: string): Promise<SecondStepSecret | undefined> {
    return this.rows.get(`${tenantId}|${accountId}`);
  }
}
