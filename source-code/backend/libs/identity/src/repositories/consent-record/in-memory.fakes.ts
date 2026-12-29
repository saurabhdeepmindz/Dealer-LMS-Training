import type { ConsentChannel } from '../../models/consent-event.model.js';
import { ConsentRecord } from '../../models/consent-record.model.js';
import { InMemoryConsentEventRepository } from '../consent-event/in-memory.fakes.js';
import { eventOf } from './event-of.js';
import type { ConsentChoiceKey, ConsentRecordRow } from '../../models/consent-record.model.js';
import { ConsentRecordRepository } from './contract.js';
import type { ConsentOwner } from './contract.js';

const ORDER: readonly ConsentChoiceKey[] = ['learning-record', 'messages', 'improve-lessons'];

export class InMemoryConsentRecordRepository extends ConsentRecordRepository {
  readonly rows: ConsentRecord[] = [];
  readonly history = new InMemoryConsentEventRepository();

  override async insertChoices(tenantId: string, rows: readonly ConsentRecordRow[], channel?: ConsentChannel): Promise<ConsentRecord[]> {
    const made = rows.map((r) => {
      if (r.tenant_id !== tenantId) throw new Error('ConsentRecord: a row for another tenant is refused');
      return ConsentRecord.from(r);
    });
    for (const m of made) {
      if (this.rows.some((x) => x.tenant_id === tenantId && x.choice === m.choice && x.customer_id === m.customer_id && x.registration_id === m.registration_id)) {
        throw new Error('ConsentRecord: this owner already has this choice');
      }
    }
    this.rows.push(...made);
    await this.history.append(tenantId, made.map((r) => eventOf(r, channel ?? null)));
    return made;
  }

  override async findByOwner(tenantId: string, owner: ConsentOwner): Promise<ConsentRecord[]> {
    return this.rows
      .filter((r) => r.tenant_id === tenantId && ('customerId' in owner ? r.customer_id === owner.customerId : r.registration_id === owner.registrationId))
      .sort((a, b) => ORDER.indexOf(a.choice) - ORDER.indexOf(b.choice));
  }

  override async switchOff(tenantId: string, customerId: string, choice: ConsentChoiceKey, changedAt: string): Promise<number> {
    const row = this.rows.find((r) => r.tenant_id === tenantId && r.customer_id === customerId && r.choice === choice);
    if (!row || !row.given || choice === 'learning-record') return 0;
    row.given = false;
    row.changed_at = changedAt;
    await this.history.append(tenantId, [eventOf(row, null)]);
    return 1;
  }

  override async attachToCustomer(tenantId: string, registrationId: string, customerId: string): Promise<number> {
    const mine = this.rows.filter((r) => r.tenant_id === tenantId && r.registration_id === registrationId);
    for (const r of mine) {
      r.customer_id = customerId;
      r.registration_id = null;
    }
    await this.history.append(tenantId, mine.map((r) => eventOf(r, null)));
    return mine.length;
  }
}
