/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/attempt-summary.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-001-BE-03
 * @story US-CUS06-001
 * @contract none
 * @slice 1  @action new  @kind service
 */
import { NotEnoughQuestionsException } from '../errors/not-enough-questions.exception.js';
import type { RetryPolicy } from '../policies/retry.policy.js';
import type { QuestionReaderPort } from '../ports/question-reader.port.js';
import type { QuizAnswerRepository } from '../repositories/quiz-answer/contract.js';
import type { QuizAttemptRepository } from '../repositories/quiz-attempt/contract.js';
import type { AssessmentSettingsReader } from './assessment-settings-reader.service.js';

/** What the introduction screen needs: counts and status only. */
export interface AttemptSummary {
  readonly status: 'NOT_STARTED' | 'IN_PROGRESS' | 'PASSED';
  readonly questionCount: number;
  readonly passMarkPct: number;
  readonly optionsPerQuestion: 3;
  readonly answered: number;
  readonly skipped: number;
  readonly attemptId: string | null;
  readonly triesLimit: number | null;
  readonly triesLeft: number | null;
  readonly unlimited: boolean;
  readonly waitLeftSeconds: number;
  readonly canStart: boolean;
}

export interface AttemptSummaryDeps {
  readonly settings: Pick<AssessmentSettingsReader, 'read'>;
  readonly questions: Pick<QuestionReaderPort, 'count'>;
  readonly attempts: Pick<QuizAttemptRepository, 'latestByCustomer' | 'latestPassed' | 'countUsed'>;
  readonly answers: Pick<QuizAnswerRepository, 'listForAttempt'>;
  readonly retry: Pick<RetryPolicy, 'triesLeft'>;
  readonly events: { emit(kind: string, detail?: { tenant?: string; route?: string }): void };
  readonly now: () => Date;
}

const DAY_MS = 86_400_000;
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * Class RTM: ST-CUS06-001-BE-03 | US-CUS06-001 | none | criteria AC-SEC-CUS-12-02
 * @class AttemptSummaryService
 * In plain words: Gives the introduction of the quiz: the number of questions and the pass mark from the tenant's settings, the status, the counts of an attempt in progress and the tries left. It refuses when the bank cannot fill the number set. It returns counts and status only, never a question or a key.
 * @dependencies AssessmentSettingsReader.read (ST-CUS06-007-BE-13); QuestionReaderPort.count (ST-CUS06-005-BE-06); QuizAttemptRepository.latestByCustomer (ST-CUS06-007-BE-07); RetryPolicy.triesLeft (ST-CUS06-007-BE-15)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AttemptSummaryService {
  constructor(private readonly deps: AttemptSummaryDeps) {}

  async summarise(tenantId: string, customerId: string): Promise<AttemptSummary> {
    if (!text(tenantId)) throw new Error('AttemptSummaryService.summarise: a tenant is needed');
    if (!text(customerId)) throw new Error('AttemptSummaryService.summarise: a customer is needed');
    const d = this.deps;
    const settings = await d.settings.read(tenantId);
    const available = await d.questions.count(tenantId, settings.vehicleTypes);
    if (available < settings.questionCount) {
      d.events.emit('assessment.not_enough_questions', { tenant: tenantId, route: 'assessment.summary' });
      throw new NotEnoughQuestionsException(`${available} of ${settings.questionCount}`);
    }
    const latest = await d.attempts.latestByCustomer(tenantId, customerId);
    const used = await d.attempts.countUsed(tenantId, customerId);
    const passed = await d.attempts.latestPassed(tenantId, customerId);
    const open = latest?.isInProgress() && this.fresh(latest.started_at, settings.keepUnsubmittedDays) ? latest : undefined;
    const counts = open ? await this.counts(tenantId, open.id) : { answered: 0, skipped: 0 };
    const ended = latest?.submitted_at ? Date.parse(latest.submitted_at) : undefined;
    const tries = d.retry.triesLeft({ triesLimit: settings.triesLimit, used, retryWaitMinutes: settings.retryWaitMinutes, ...(ended !== undefined ? { lastEndedAtMs: ended, nowMs: d.now().getTime() } : {}) });
    return {
      status: passed ? 'PASSED' : open ? 'IN_PROGRESS' : 'NOT_STARTED',
      questionCount: settings.questionCount,
      passMarkPct: settings.passMarkPct,
      optionsPerQuestion: 3,
      ...counts,
      attemptId: open && !passed ? open.id : null,
      triesLimit: settings.triesLimit,
      triesLeft: tries.left,
      unlimited: tries.unlimited,
      waitLeftSeconds: tries.waitLeftSeconds,
      canStart: tries.unlimited || (tries.left ?? 0) > 0,
    };
  }

  private fresh(startedAt: string, keepDays: number): boolean {
    return this.deps.now().getTime() - Date.parse(startedAt) <= keepDays * DAY_MS;
  }

  private async counts(tenantId: string, attemptId: string): Promise<{ answered: number; skipped: number }> {
    const rows = await this.deps.answers.listForAttempt(tenantId, attemptId);
    return { answered: rows.filter((r) => r.option_chosen !== null).length, skipped: rows.filter((r) => r.skipped).length };
  }
}
