/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/services/answer-recording.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-007-BE-01
 * @story US-CUS04-007
 * @contract none
 * @slice 7  @action new  @kind service
 */

import type { AuditEvent } from '@libs/audit';
import { LogMasker } from '@libs/common';
import type { TenantContext } from '@libs/database';
import type { SecurityEventEmitter } from '@libs/observability';
import { RecordWriteException } from '../errors/record-write.exception.js';
import type { AnswerLogPort } from '../ports/answer-log.port.js';
import type { UnansweredQuestionPort } from '../ports/unanswered-question.port.js';

export interface AnsweredQuestion {
  /** The key of the question (the request's idempotency key). */
  readonly key: string;
  readonly customerId: string;
  /** Used only to take the name out of the question; never stored. */
  readonly customerName?: string;
  readonly dealerId?: string;
  readonly question: string;
  readonly answer: { readonly kind: 'approved' | 'model' | 'none'; readonly version?: string; readonly model?: string; readonly label?: string };
  readonly shown: boolean;
  /** False for a refusal that is not a question to be answered later (rude, blank, another language). */
  readonly unanswered?: boolean;
}

export interface AnswerRecordingDeps {
  readonly tenant: Pick<TenantContext, 'requireTenant'>;
  readonly unanswered: UnansweredQuestionPort;
  readonly log: AnswerLogPort;
  readonly audit: { record(event: AuditEvent): Promise<unknown> };
  readonly events: Pick<SecurityEventEmitter, 'emit'>;
  readonly now: () => number;
  readonly masker?: Pick<LogMasker, 'maskLine'>;
}

export const MODEL_LABEL = 'Agent response';
export const ANSWER_RECORD_FAILED_EVENT = 'assistant_answer_record_failed';

const MASK = '***';
const EMAIL = /[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+/g;
/** Eight or more digits of any script, with the spaces, dots, dashes or brackets people put between them. */
const LONG_NUMBER = /\+?\p{Nd}(?:[\s().-]{0,2}\p{Nd}){7,}/gu;

/**
 * Class RTM: ST-CUS04-007-BE-01 | US-CUS04-007 | none | criteria none of its own (platform controls apply)
 * @class AnswerRecordingService
 * @owasp A02 AC-SEC-CUS-10-12
 * @owasp A09 AC-SEC-CUS-10-13
 * Control (A02): No voice, name or mobile number is stored with the unanswered question; log lines are masked [Reuse LogMasker, MaskedLogger (LLD-EPIC-PLT-01)]
 * Control (A09): Each answer writes an audit entry with question, answer version or model, time and result [Reuse AuditWriter (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform records unanswered questions and keeps an audit trail of answers. In short: when the answer has no approved match, call UnansweredQuestionRecorder.record (EPIC-CUS-05) with the question text; the record holds no voice recording, name or mobile number: the text ...
 * @dependencies UnansweredQuestionRecorder.record (other epic or framework); AssistantAnswerLog.append (other epic or framework); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AnswerRecordingService {
  constructor(private readonly deps: AnswerRecordingDeps) {}

  /** Never throws for a failed write: the answer is still shown, the alarm is raised and the failure is returned. */
  async afterAnswer(asked: AnsweredQuestion): Promise<{ readonly label?: string; readonly failure?: RecordWriteException }> {
    const tenantId = this.deps.tenant.requireTenant();
    const at = new Date(this.deps.now()).toISOString();
    const text = this.withoutPersonalDetails(asked.question, asked.customerName);
    const label = asked.answer.kind === 'model' ? asked.answer.label || MODEL_LABEL : undefined;
    const shown = label === undefined ? {} : { label };
    let failure: RecordWriteException | undefined;
    const attempt = async <T>(write: () => Promise<T>): Promise<T | undefined> => {
      try {
        return await write();
      } catch (error) {
        failure = new RecordWriteException(error);
        this.deps.events.emit(ANSWER_RECORD_FAILED_EVENT, { tenant: tenantId });
        return undefined;
      }
    };
    const { version, model, kind } = asked.answer;
    const logged = await attempt(() => this.deps.log.append({ tenantId, key: asked.key, question: text, answerKind: kind, version, model, label, result: asked.shown ? 'shown' : 'not_shown', at }));
    if (logged?.isNew === false) return shown;
    if (kind !== 'approved' && asked.unanswered !== false) await attempt(() => this.deps.unanswered.record({ tenantId, dealerId: asked.dealerId, text, askedAt: at }));
    await attempt(() => this.deps.audit.record(this.auditEvent(asked, tenantId, text, at)));
    return failure ? { ...shown, failure } : shown;
  }

  /** One entry for each answer: the question, the version or model, the time and the result. */
  private auditEvent(asked: AnsweredQuestion, tenantId: string, text: string, at: string): AuditEvent {
    const { kind, version, model } = asked.answer;
    const what = `assistant answer: kind=${kind} version=${version ?? '-'} model=${model ?? '-'} at=${at} question="${text}"`;
    return { kind: 'action', what, result: asked.shown ? 'success' : 'failure', actorId: asked.customerId, tenantId, unitId: asked.dealerId };
  }

  /** Numbers, e-mail addresses and the customer's own name. Names of other people are the free-text masker's job (US-CUS05-006). */
  private withoutPersonalDetails(question: string, name: string | undefined): string {
    let out = (this.deps.masker ?? new LogMasker()).maskLine(question).replace(EMAIL, MASK).replace(LONG_NUMBER, MASK);
    for (const word of (name ?? '').split(/\s+/)) {
      if (word.length < 2) continue;
      const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      out = out.replace(new RegExp(`(?<![\\p{L}\\p{M}])${escaped}(?![\\p{L}\\p{M}])`, 'giu'), MASK);
    }
    return out;
  }
}
