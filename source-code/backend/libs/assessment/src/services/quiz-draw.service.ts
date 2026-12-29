/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/quiz-draw.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-002-BE-02
 * @story US-CUS06-002
 * @contract none
 * @slice 2  @action new  @kind service
 */
import type { AttemptTransitions } from '../policies/attempt-transitions.policy.js';
import type { RetryPolicy } from '../policies/retry.policy.js';
import type { CustomerDealerPort } from '../ports/customer-dealer.port.js';
import type { DrawableQuestion, QuestionReaderPort, QuestionView } from '../ports/question-reader.port.js';
import type { QuizAnswerRepository } from '../repositories/quiz-answer/contract.js';
import type { QuizAttemptRepository } from '../repositories/quiz-attempt/contract.js';
import type { AssessmentSettingsReader } from './assessment-settings-reader.service.js';
import type { QuestionPicker } from './question-picker.service.js';

/** One question of the attempt as the customer sees it: the number, text, options and picture; never the right option. */
export interface DrawnQuestion extends QuestionView {
  readonly number: number;
}

export interface StartedAttempt {
  readonly attemptId: string;
  readonly questions: readonly DrawnQuestion[];
}

export interface QuizDrawDeps {
  readonly settings: Pick<AssessmentSettingsReader, 'read'>;
  readonly retry: Pick<RetryPolicy, 'assertTriesLeft'>;
  readonly questions: Pick<QuestionReaderPort, 'drawable' | 'byVersions'>;
  readonly picker: Pick<QuestionPicker, 'pick'>;
  readonly attempts: Pick<QuizAttemptRepository, 'countUsed' | 'latestByCustomer' | 'close' | 'insert'>;
  readonly answers: Pick<QuizAnswerRepository, 'seenQuestionIds' | 'clearForAttempt' | 'insertDrawn'>;
  readonly transaction: { run<T>(work: () => Promise<T>): Promise<T> };
  readonly transitions: Pick<AttemptTransitions, 'assertAllowed'>;
  readonly audit: { record(event: { kind: 'action'; what: string; result: 'applied'; actorId: string; tenantId: string }): Promise<unknown> };
  readonly newId: () => string;
  readonly now: () => Date;
  /** The dealer of the customer, kept on the attempt for dealer reports. */
  readonly dealers: CustomerDealerPort;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * Class RTM: ST-CUS06-002-BE-02 | US-CUS06-002 | none | criteria AC-SEC-CUS-12-01
 * @class QuizDrawService
 * In plain words: Starts an attempt. It refuses when the tries are used (even on a direct call) or the bank is short; draws the questions with unseen ones first; in one transaction closes an unsubmitted attempt, clears its answers, stores the new attempt with the pass mark and question count copied from the settings, stores the drawn question versions and writes an audit record; returns the questions to show, never a key.
 * @dependencies AssessmentSettingsReader.read (ST-CUS06-007-BE-13); RetryPolicy.assertTriesLeft (ST-CUS06-007-BE-15); QuestionReaderPort.drawable (ST-CUS06-005-BE-06); QuestionPicker.pick (ST-CUS06-002-BE-03); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class QuizDrawService {
  constructor(private readonly deps: QuizDrawDeps) {}

  async start(tenantId: string, customerId: string, language: string): Promise<StartedAttempt> {
    if (!text(tenantId)) throw new Error('QuizDrawService.start: a tenant is needed');
    if (!text(customerId)) throw new Error('QuizDrawService.start: a customer is needed');
    if (!text(language)) throw new Error('QuizDrawService.start: a language is needed');
    const d = this.deps;
    const settings = await d.settings.read(tenantId);
    d.retry.assertTriesLeft(settings.triesLimit, await d.attempts.countUsed(tenantId, customerId));
    const candidates = await d.questions.drawable(tenantId, settings.vehicleTypes, language);
    const seen = await d.answers.seenQuestionIds(tenantId, customerId);
    const picked = d.picker.pick(candidates, seen, settings.questionCount);
    const attemptId = d.newId();
    await d.transaction.run(async () => {
      const dealerId = await d.dealers.dealerOf(tenantId, customerId);
      await this.replaceOpenAttempt(tenantId, customerId);
      await this.store(tenantId, customerId, language, attemptId, picked, settings, dealerId ?? null);
      await d.audit.record({ kind: 'action', what: 'assessment.attempt.start', result: 'applied', actorId: customerId, tenantId });
    });
    return { attemptId, questions: await this.show(tenantId, language, picked) };
  }

  private async replaceOpenAttempt(tenantId: string, customerId: string): Promise<void> {
    const open = await this.deps.attempts.latestByCustomer(tenantId, customerId);
    if (!open || !open.isInProgress()) return;
    this.deps.transitions.assertAllowed(open.status, 'closed');
    await this.deps.attempts.close(tenantId, customerId, open.id);
    await this.deps.answers.clearForAttempt(tenantId, open.id);
  }

  private async store(tenantId: string, customerId: string, language: string, attemptId: string, picked: readonly DrawableQuestion[], settings: { questionCount: number; passMarkPct: number }, dealerId: string | null): Promise<void> {
    const d = this.deps;
    await d.attempts.insert(tenantId, { id: attemptId, tenant_id: tenantId, customer_id: customerId, dealer_id: dealerId, status: 'in_progress', question_count: settings.questionCount, pass_mark_pct: settings.passMarkPct, language, started_at: d.now().toISOString(), submitted_at: null, correct_count: null, wrong_count: null, skipped_count: null, passed: null });
    await d.answers.insertDrawn(tenantId, picked.map((q, i) => ({ id: d.newId(), tenant_id: tenantId, attempt_id: attemptId, question_id: q.questionId, question_version: q.version, number: i + 1, option_chosen: null, skipped: false, answered_at: null })));
  }

  private async show(tenantId: string, language: string, picked: readonly DrawableQuestion[]): Promise<DrawnQuestion[]> {
    const views = await this.deps.questions.byVersions(tenantId, picked.map((q) => ({ questionId: q.questionId, version: q.version })), language);
    const shown = picked.flatMap((q, i) => {
      const v = views.find((x) => x.questionId === q.questionId && x.version === q.version);
      return v ? [{ ...v, number: i + 1 }] : [];
    });
    if (shown.length !== picked.length) throw new Error('QuizDrawService.start: a drawn question could not be read from the question bank');
    return shown;
  }
}
