import { OneTimeCode } from '../../models/one-time-code.model.js';
import type { OneTimeCodeRow } from '../../models/one-time-code.model.js';
import { OneTimeCodeRepository } from './contract.js';
import type { TryResult } from './contract.js';

/** In-memory stand-in for the one_time_code table (tests and the first run). The same rules as the table. */
export class InMemoryOneTimeCodeRepository extends OneTimeCodeRepository {
  readonly rows: OneTimeCode[] = [];

  override async insert(tenantId: string, row: OneTimeCodeRow): Promise<OneTimeCode> {
    if (row.tenant_id !== tenantId) throw new Error('OneTimeCode: a row for another tenant is refused');
    const made = OneTimeCode.from(row);
    if (this.rows.some((r) => r.id === made.id)) throw new Error('OneTimeCode: this id already exists');
    if (made.status === 'issued' && this.rows.some((r) => r.tenant_id === tenantId && r.registration_id === made.registration_id && r.status === 'issued')) {
      throw new Error('OneTimeCode: this registration already has an issued code');
    }
    this.rows.push(made);
    return made;
  }

  override async supersedeOlder(tenantId: string, registrationId: string): Promise<number> {
    const open = this.rows.filter((r) => r.tenant_id === tenantId && r.registration_id === registrationId && r.status === 'issued');
    for (const r of open) r.status = 'superseded';
    return open.length;
  }

  override async latestFor(tenantId: string, registrationId: string): Promise<OneTimeCode | undefined> {
    return this.rows
      .filter((r) => r.tenant_id === tenantId && r.registration_id === registrationId)
      .sort((a, b) => Date.parse(b.issued_at) - Date.parse(a.issued_at))[0];
  }

  override async addTry(tenantId: string, id: string, maxTries: number, lockedUntil: string): Promise<TryResult | undefined> {
    const row = this.rows.find((r) => r.tenant_id === tenantId && r.id === id);
    if (!row || row.status !== 'issued') return undefined;
    row.tries += 1;
    const locked = row.tries >= maxTries;
    if (locked) {
      row.status = 'locked';
      row.locked_until = lockedUntil;
    }
    return { tries: row.tries, locked };
  }

  override async markUsedIfOpen(tenantId: string, id: string, at: string): Promise<number> {
    const row = this.rows.find((r) => r.tenant_id === tenantId && r.id === id);
    if (!row || !row.isOpen(Date.parse(at))) return 0;
    row.status = 'used';
    return 1;
  }

  override async markUnsent(tenantId: string, id: string): Promise<number> {
    const row = this.rows.find((r) => r.tenant_id === tenantId && r.id === id);
    if (!row || row.status !== 'issued') return 0;
    row.status = 'unsent';
    return 1;
  }
}
