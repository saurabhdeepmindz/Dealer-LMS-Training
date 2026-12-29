/**
 * @file    database.ts
 * @module  Identity
 * @story   US-CUS01-004
 * @subtask ST-CUS01-004-BE-13
 * @status  built
 * @since   2026-12-30
 * @fix     DEF-PLT-013
 *
 * In plain words: the removal as Knex statements on the jobs connection: the one role that may delete across tenants.
 */
import type { Knex } from 'knex';
import { RegistrationCleanupRepository } from './contract.js';
import type { CleanupCounts } from './contract.js';

export class DatabaseRegistrationCleanupRepository extends RegistrationCleanupRepository {
  constructor(private readonly jobs: Knex) {
    super();
  }

  override async removeStale(cutoff: Date): Promise<CleanupCounts> {
    const before = cutoff.toISOString();
    return this.jobs.transaction(async (trx) => {
      const unfinished = () =>
        trx('registration').select('id').where('created_at', '<', before).andWhere((w) => void w.whereNot('status', 'used').orWhereNull('customer_id'));
      const codes = await trx('one_time_code').where('issued_at', '<', before).orWhereIn('registration_id', unfinished()).delete();
      await trx('consent_record').whereIn('registration_id', unfinished()).delete();
      await trx('consent_event').whereIn('registration_id', unfinished()).delete();
      const registrations = await trx('registration').whereIn('id', unfinished()).delete();
      return { codes, registrations };
    });
  }
}
