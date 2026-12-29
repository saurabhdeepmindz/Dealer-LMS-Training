/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/consent.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-002-BE-06
 * @story US-CUS01-002
 * @contract API-AUTH-08, API-AUTH-07, API-AUTH-01
 * @slice 2  @action new  @kind service
 */
import type { AuditWriter } from '@libs/audit';
import { BaseException } from '@libs/common';
import type { TransactionHelper } from '@libs/database';
import { NoticeNotFoundException } from '../errors/notice-not-found.exception.js';
import type { ConsentChannel } from '../models/consent-event.model.js';
import type { ConsentChoiceKey, ConsentRecordRow } from '../models/consent-record.model.js';
import type { ConsentChoicePolicy } from '../policies/consent-choice.policy.js';
import type { TenantSettingsPort } from '../ports/tenant-settings.port.js';
import type { ConsentNoticeRepository } from '../repositories/consent-notice/contract.js';
import type { ConsentOwner, ConsentRecordRepository } from '../repositories/consent-record/contract.js';
import type { NoticeTextCleaner } from './notice-text-cleaner.service.js';

/** The consent notice as it is shown: every text is plain text. */
export interface NoticeView {
  readonly noticeVersion: string;
  readonly language: string;
  readonly summary: string;
  readonly choices: ReadonlyArray<{ readonly key: ConsentChoiceKey; readonly required: boolean; readonly label: string; readonly text: string }>;
  readonly neverKept: string;
  readonly fullText: string;
}

/** The choices in force for a customer. The learning record is always on. */
export interface ConsentState {
  readonly learningRecord: true;
  readonly messages: boolean;
  readonly improveLessons: boolean;
}

export interface ConsentServiceDeps {
  readonly notices: Pick<ConsentNoticeRepository, 'findCurrent'>;
  readonly records: ConsentRecordRepository;
  readonly cleaner: Pick<NoticeTextCleaner, 'clean'>;
  readonly policy: Pick<ConsentChoicePolicy, 'assertWithdrawable'>;
  readonly tenant: { requireTenant(): string };
  readonly tx: Pick<TransactionHelper, 'run'>;
  readonly audit: Pick<AuditWriter, 'record'>;
  readonly settings?: Pick<TenantSettingsPort, 'lookFor'>;
  readonly now: () => number;
  readonly newId: () => string;
}

export interface RecordInput {
  readonly owner: ConsentOwner;
  readonly messages: boolean;
  readonly improveLessons: boolean;
  readonly noticeVersion: string;
  readonly languageShown: string;
  /** Where the consent was given; kept in the history. */
  readonly channel?: ConsentChannel;
}

export interface WithdrawInput {
  /** The customer of the verified token. */
  readonly callerId: string;
  /** The customer the call names, if it names one; it must be the caller. */
  readonly ownerId?: string;
  readonly choices: readonly string[];
}

const refuseAccess = (): BaseException => new BaseException('ACCESS_DENIED', 'You do not have access to this.', 403);
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * ConsentService: notice, record, withdraw. The consent notice, the consent given at registration and the withdrawal of a choice.
 * In plain words: `notice` gives the current notice of the tenant (tenant from the platform context, never from the request) with
 * every text as plain text. `record` is called by the registration inside its transaction: it stores one row per choice, the
 * learning record always on, and writes an audit entry. `withdraw` takes the customer from the verified token only (a record of
 * another customer is refused and nothing changes), refuses the learning record, switches the choices off with one conditional
 * update each inside one transaction, writes an audit entry for what changed, and returns the choices now in force. A choice that
 * is already off is ignored without an error.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-002 | workflow none | frd FR-009.2 | contract API-AUTH-07, API-AUTH-08 | subtask ST-CUS01-002-BE-06
 * @story    US-CUS01-002
 * @subtask  ST-CUS01-002-BE-06
 * @contract API-AUTH-07, API-AUTH-08
 * @ac       AC-US-CUS01-002-01, AC-US-CUS01-002-02, AC-US-CUS01-002-03, AC-US-CUS01-002-04, AC-US-CUS01-002-05, AC-US-CUS01-002-07, AC-US-CUS01-002-08
 * @owasp A01, A09 AC-SEC-CUS-03-02; AC-SEC-CUS-03-03
 * @dependencies ConsentNoticeRepository.findCurrent (ST-CUS01-002-BE-11); NoticeTextCleaner.clean (ST-CUS01-002-BE-07); TenantContext.requireTenant (ST-PLT01-001-BE-09); ConsentChoicePolicy.assertWithdrawable (ST-CUS01-002-BE-08); ConsentRecordRepository.switchOff (ST-CUS01-002-BE-12); TransactionHelper.run (ST-PLT01-006-BE-01); AuditWriter.record (ST-PLT01-012-BE-01); NoticeNotFoundException (ST-CUS01-002-BE-13)
 */
export class ConsentService {
  constructor(private readonly deps: ConsentServiceDeps) {}

  async notice(language?: string): Promise<NoticeView> {
    const tenantId = this.deps.tenant.requireTenant();
    const lang = language ?? (await this.deps.settings?.lookFor(tenantId))?.languages[0] ?? 'en';
    const notice = await this.deps.notices.findCurrent(tenantId, lang, new Date(this.deps.now()).toISOString());
    if (!notice) throw new NoticeNotFoundException();
    const clean = (v: string): string => this.deps.cleaner.clean(v);
    return {
      noticeVersion: notice.version,
      language: notice.language,
      summary: clean(notice.summary),
      choices: notice.choices.map((c) => ({ key: c.key, required: c.required, label: clean(c.label), text: clean(c.text) })),
      neverKept: clean(notice.never_kept_note),
      fullText: clean(notice.full_text),
    };
  }

  async record(input: RecordInput): Promise<void> {
    const tenantId = this.deps.tenant.requireTenant();
    const at = new Date(this.deps.now()).toISOString();
    const owner = input.owner;
    const given: ReadonlyArray<[ConsentChoiceKey, boolean]> = [['learning-record', true], ['messages', input.messages === true], ['improve-lessons', input.improveLessons === true]];
    const rows: ConsentRecordRow[] = given.map(([choice, on]) => ({
      id: this.deps.newId(), tenant_id: tenantId, customer_id: 'customerId' in owner ? owner.customerId : null, registration_id: 'registrationId' in owner ? owner.registrationId : null,
      choice, given: on, notice_version: input.noticeVersion, language_shown: input.languageShown, changed_at: at,
    }));
    await this.deps.records.insertChoices(tenantId, rows, input.channel);
    await this.deps.audit.record({ kind: 'action', result: 'applied', tenantId, actorId: 'customerId' in owner ? owner.customerId : owner.registrationId, what: `consent given: ${given.filter(([, on]) => on).map(([c]) => c).join(', ')} (notice ${input.noticeVersion})` });
  }

  async withdraw(input: WithdrawInput): Promise<ConsentState> {
    const tenantId = this.deps.tenant.requireTenant();
    if (!text(input?.callerId)) throw refuseAccess();
    if (input.ownerId !== undefined && input.ownerId !== input.callerId) {
      await this.deps.audit.record({ kind: 'refusal', result: 'refused', tenantId, actorId: input.callerId, what: 'consent withdrawal refused: the record is not the caller own' });
      throw refuseAccess();
    }
    const choices = this.deps.policy.assertWithdrawable(input.choices);
    await this.deps.tx.run(async () => {
      const at = new Date(this.deps.now()).toISOString();
      const changed: ConsentChoiceKey[] = [];
      for (const choice of choices) if ((await this.deps.records.switchOff(tenantId, input.callerId, choice, at)) > 0) changed.push(choice);
      if (changed.length > 0) await this.deps.audit.record({ kind: 'action', result: 'applied', tenantId, actorId: input.callerId, what: `consent withdrawn: ${changed.join(', ')}` });
    });
    return this.stateOf(tenantId, input.callerId);
  }

  private async stateOf(tenantId: string, customerId: string): Promise<ConsentState> {
    const rows = await this.deps.records.findByOwner(tenantId, { customerId });
    const on = (c: ConsentChoiceKey): boolean => rows.some((r) => r.choice === c && r.given);
    return { learningRecord: true, messages: on('messages'), improveLessons: on('improve-lessons') };
  }
}
