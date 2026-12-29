/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/messaging/src/services/sms-send-job.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-011-BE-01
 * @story US-CUS01-011
 * @contract none (outbox effect sms.send-code)
 * @slice 11  @action new  @kind service
 * @fix     DEF-PLT-002 (2026-12-29): onDeadLetter gives the tenant of the entry to its repository call
 */
import { TenantContext } from '@libs/database';
import type { FieldCipher } from '@libs/infrastructure';
import type { MaskedLogger, SecurityEventEmitter } from '@libs/observability';
import { ProviderFailedException } from '../errors/provider-failed.exception.js';
import type { TextMessagePort } from '../ports/text-message.port.js';
import type { EffectContext, OutboxDispatcher } from './outbox-dispatcher.service.js';
import type { SmsTemplate } from './sms-template.service.js';

/** The effect name of the outbox entry this job handles (written by OneTimeCodeService). */
export const SMS_SEND_EFFECT = 'sms.send-code';
export const SMS_DEAD_LETTER_EVENT = 'sms_send_dead_letter';

/** What OneTimeCodeService puts in the payload: the code record id, the code and the number still encrypted, and the language. */
interface SendCodePayload {
  readonly codeRecordId: string;
  readonly codeEncrypted: string;
  readonly mobileEncrypted: string;
  readonly language?: string;
}

export interface SmsSendJobDeps {
  readonly cipher: Pick<FieldCipher, 'decrypt'>;
  readonly template: Pick<SmsTemplate, 'render'>;
  readonly port: Pick<TextMessagePort, 'send'>;
  /** Marks a code that was never sent (OneTimeCodeRepository.markUnsent; passed in so this library never imports the identity library). */
  readonly codes: { markUnsent(tenantId: string, codeRecordId: string): Promise<number> };
  readonly events: Pick<SecurityEventEmitter, 'emit'>;
  readonly logger: Pick<MaskedLogger, 'error'>;
  /** The programme name and the life of the code in minutes that the text states (from tenant settings and OneTimeCodeConfig). */
  readonly settings: { readonly programmeName: string; readonly lifeMinutes: number };
  /** Gives the tenant of the entry to the repository; the outbox processor runs with no tenant in context. */
  readonly tenant?: Pick<TenantContext, 'run'>;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * SmsSendJob: handle, onDeadLetter. Sends the one-time code by text message from the outbox.
 * In plain words: `handle` reads the outbox payload, decrypts the code and the number with FieldCipher, writes the text in the
 * language of the customer (SmsTemplate) and sends it through TextMessagePort for the tenant of the entry. The port reads the
 * connector settings and keys from the secret service; this class never holds them. Any failure becomes ProviderFailedException
 * with no provider text, and the processor retries with growing waits up to its limit. The log line names the effect and the
 * tenant only, never the code, the number or the provider text. `onDeadLetter` runs after the last failed try: it raises the alarm,
 * then marks the code record as unsent, so no usable code exists that was never sent; the outbox entry stays visible with its
 * attempts. `register` wires both to OutboxDispatcher.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-011 | workflow none | frd FR-009.2 | contract none | subtask ST-CUS01-011-BE-01
 * @story    US-CUS01-011
 * @subtask  ST-CUS01-011-BE-01
 * @contract none
 * @ac       AC-US-CUS01-011-01, AC-US-CUS01-011-02, AC-US-CUS01-011-04, AC-US-CUS01-011-05, AC-US-CUS01-011-06
 * @owasp A04 AC-SEC-CUS-01-X-04
 * @owasp A05 AC-SEC-CUS-01-X-01
 * @owasp A10 AC-SEC-CUS-02-06
 * @dependencies FieldCipher.decrypt (ST-CUS01-003-BE-08); SmsTemplate.render (ST-CUS01-011-BE-04); TextMessagePort.send (ST-CUS01-011-BE-02); OutboxDispatcher.dispatch (ST-PLT01-006-BE-05); MaskedLogger.error (ST-PLT01-011-BE-03); SecurityEventEmitter.emit (ST-PLT01-013-BE-01); ProviderFailedException (ST-CUS01-011-BE-06)
 */
export class SmsSendJob {
  constructor(private readonly deps: SmsSendJobDeps) {}

  /** Registers the job as the handler and the dead-letter handler of the effect sms.send-code. */
  register(dispatcher: Pick<OutboxDispatcher, 'register' | 'registerDeadLetter'>): void {
    dispatcher.register(SMS_SEND_EFFECT, (payload, context) => this.handle(payload, context));
    dispatcher.registerDeadLetter(SMS_SEND_EFFECT, (payload, context) => this.onDeadLetter(payload, context));
  }

  async handle(payload: Record<string, unknown>, context: EffectContext): Promise<void> {
    const { tenantId } = context ?? {};
    const p = this.read(payload);
    if (!text(tenantId)) throw new Error('SmsSendJob.handle: the entry has no tenant');
    try {
      const code = await this.deps.cipher.decrypt(p.codeEncrypted, 'otc.code');
      const to = await this.deps.cipher.decrypt(p.mobileEncrypted, 'customer.mobile');
      const body = this.deps.template.render({ language: p.language, programmeName: this.deps.settings.programmeName, code, lifeMinutes: this.deps.settings.lifeMinutes });
      await this.deps.port.send({ tenantId, to, text: body });
    } catch (error) {
      this.deps.logger.error('text message send failed', { effect: SMS_SEND_EFFECT, tenant: tenantId });
      throw new ProviderFailedException(error);
    }
  }

  async onDeadLetter(payload: Record<string, unknown>, context: EffectContext): Promise<void> {
    const { tenantId } = context ?? {};
    const p = this.read(payload);
    if (!text(tenantId)) throw new Error('SmsSendJob.onDeadLetter: the entry has no tenant');
    this.deps.events.emit(SMS_DEAD_LETTER_EVENT, { tenant: tenantId });
    this.deps.logger.error('text message given up', { effect: SMS_SEND_EFFECT, tenant: tenantId });
    const tenant = this.deps.tenant ?? new TenantContext();
    await tenant.run({ tenantId }, () => this.deps.codes.markUnsent(tenantId, p.codeRecordId));
  }

  private read(payload: Record<string, unknown>): SendCodePayload {
    const { codeRecordId, codeEncrypted, mobileEncrypted, language } = payload ?? {};
    if (!text(codeRecordId) || !text(codeEncrypted) || !text(mobileEncrypted)) throw new Error('SmsSendJob: the entry payload is not complete');
    return { codeRecordId, codeEncrypted, mobileEncrypted, ...(typeof language === 'string' ? { language } : {}) };
  }
}
