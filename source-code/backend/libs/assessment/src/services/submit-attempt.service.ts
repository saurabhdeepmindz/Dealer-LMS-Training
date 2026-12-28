/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/submit-attempt.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-005-BE-03
 * @story US-CUS06-005
 * @contract none
 * @slice 5  @action new  @kind service
 */
import { BaseException } from '@libs/common';
import { AttemptNotFoundException } from '../errors/attempt-not-found.exception.js';
import { AttemptSubmittedException } from '../errors/attempt-submitted.exception.js';
import type { AttemptTransitions } from '../policies/attempt-transitions.policy.js';
import type { PassMarkPolicy } from '../policies/pass-mark.policy.js';
import type { CertificateIssuerPort, IssuedCertificate } from '../ports/certificate-issuer.port.js';
import type { StageCompletionReaderPort } from '../ports/stage-completion-reader.port.js';
import type { QuizAnswerRepository } from '../repositories/quiz-answer/contract.js';
import type { QuizAttemptRepository } from '../repositories/quiz-attempt/contract.js';
import type { QuizAttemptLessonRepository } from '../repositories/quiz-attempt-lesson/contract.js';
import type { LessonRevisitBuilder, LessonToRevisit } from './lesson-revisit-builder.service.js';
import type { ScoringService } from './scoring.service.js';

/** One answer of the body: the question and the option 1 to 3, or null for a skip. */
export interface SubmittedAnswer {
  readonly questionId: string;
  readonly option: 1 | 2 | 3 | null;
}

export interface SubmitBody {
  readonly answers: readonly SubmittedAnswer[];
}

/** The stored result of a submit: counts, pass mark, passed flag, lessons to look at again and the certificate if one was issued. */
export interface SubmittedResult {
  readonly attemptId: string;
  readonly status: 'passed' | 'not_passed';
  readonly correct: number;
  readonly wrong: number;
  readonly skipped: number;
  readonly total: number;
  readonly passMarkPct: number;
  readonly passed: boolean;
  readonly lessons: readonly LessonToRevisit[];
  readonly certificate: IssuedCertificate | null;
}

export interface SubmitAttemptDeps {
  readonly attempts: Pick<QuizAttemptRepository, 'lockOwned' | 'moveToSubmitted' | 'markSubmitted'>;
  readonly answers: Pick<QuizAnswerRepository, 'listForAttempt' | 'upsert'>;
  readonly lessons: Pick<QuizAttemptLessonRepository, 'insertMany'>;
  readonly scoring: Pick<ScoringService, 'score'>;
  readonly passMark: Pick<PassMarkPolicy, 'isPassed'>;
  readonly revisit: Pick<LessonRevisitBuilder, 'build'>;
  readonly stages: Pick<StageCompletionReaderPort, 'openStages'>;
  readonly certificates: Pick<CertificateIssuerPort, 'issueIfEligible'>;
  readonly transaction: { run<T>(work: () => Promise<T>): Promise<T> };
  readonly transitions: Pick<AttemptTransitions, 'assertAllowed'>;
  readonly audit: { record(event: { kind: 'action'; what: string; result: 'applied'; actorId: string; tenantId: string }): Promise<unknown> };
  readonly newId: () => string;
  readonly now: () => Date;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const SUBMITTED = ['submitted', 'passed', 'not_passed'];

const refuseAnswers = (): BaseException => new BaseException('VALIDATION_FAILED', 'Some fields are not valid.', 422, [{ field: 'answers', message: 'Give answers for questions of this attempt only, once each, with an option of 1 to 3 or none.' }]);

/**
 * Class RTM: ST-CUS06-005-BE-03 | US-CUS06-005 | none | criteria AC-SEC-CUS-13-03, AC-SEC-CUS-13-05, AC-SEC-CUS-13-06, AC-SEC-CUS-13-07
 * @class SubmitAttemptService
 * @owasp A01 AC-SEC-CUS-13-05
 * @owasp A04 AC-SEC-CUS-13-03
 * @owasp A04 AC-SEC-CUS-13-06
 * @owasp A09 AC-SEC-CUS-13-07
 * Control (A01): A submit for an attempt of another customer - when it is sent : it is refused and the attempt is not changed. [Reuse BaseModel (LLD-EPIC-PLT-01)]
 * Control (A04): An attempt already Submitted - when a submit with another Idempotency-Key arrives : it is refused with the conflict error and the stored result is unchanged. [Reuse StatusTransitionPolicy (LLD-EPIC-PLT-01)]
 * Control (A04): A submit - when it is scored : the scoring, the stored result and the audit record are written in one transaction; if a step fails, none is kept. [Reuse TransactionHelper (LLD-EPIC-PLT-01)]
 * Control (A09): A submit - when it is stored : an audit entry with who, what, when and result is written. [Reuse AuditWriter (LLD-EPIC-PLT-01)]
 * In plain words: Scores an attempt once on the server and asks for the certificate on a pass, all in one transaction.
 * @dependencies TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); QuizAttemptRepository.lockOwned (ST-CUS06-007-BE-07); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); ScoringService.score (ST-CUS06-005-BE-04); PassMarkPolicy.isPassed (ST-CUS06-007-BE-14); LessonRevisitBuilder.build (ST-CUS06-005-BE-05); StageCompletionReaderPort.openStages (ST-CUS06-005-BE-08); CertificateIssuerPort.issueIfEligible (ST-CUS06-005-BE-10); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SubmitAttemptService {
  constructor(private readonly deps: SubmitAttemptDeps) {}

  async submit(tenantId: string, customerId: string, attemptId: string, body: SubmitBody): Promise<SubmittedResult> {
    if (!text(tenantId)) throw new Error('SubmitAttemptService.submit: a tenant is needed');
    if (!text(customerId)) throw new Error('SubmitAttemptService.submit: a customer is needed');
    if (!text(attemptId)) throw new Error('SubmitAttemptService.submit: an attempt is needed');
    return this.deps.transaction.run(() => this.inside(tenantId, customerId, attemptId, body));
  }

  private async inside(tenantId: string, customerId: string, attemptId: string, body: SubmitBody): Promise<SubmittedResult> {
    const d = this.deps;
    const attempt = await d.attempts.lockOwned(tenantId, customerId, attemptId);
    if (!attempt) throw new AttemptNotFoundException('no such attempt for this customer');
    if (SUBMITTED.includes(attempt.status)) throw new AttemptSubmittedException();
    d.transitions.assertAllowed(attempt.status, 'submitted');
    await this.saveBody(tenantId, attemptId, body);
    if ((await d.attempts.moveToSubmitted(tenantId, customerId, attemptId, d.now().toISOString())) !== 1) throw new AttemptSubmittedException('lost the race to another submit');
    const score = await d.scoring.score(tenantId, await d.answers.listForAttempt(tenantId, attemptId));
    const passed = d.passMark.isPassed(score.correct, score.total, attempt.pass_mark_pct);
    d.transitions.assertAllowed('submitted', passed ? 'passed' : 'not_passed');
    if ((await d.attempts.markSubmitted(tenantId, attemptId, { correct: score.correct, wrong: score.wrong, skipped: score.skipped, passed })) !== 1) throw new Error('SubmitAttemptService.submit: the result could not be stored');
    const lessons = await d.revisit.build(tenantId, score.missed, attempt.language);
    await d.lessons.insertMany(tenantId, lessons.map((l) => ({ id: d.newId(), tenant_id: tenantId, attempt_id: attemptId, lesson_id: l.lessonId, question_count: l.questionCount })));
    const certificate = passed && (await d.stages.openStages(tenantId, customerId)).length === 0 ? ((await d.certificates.issueIfEligible(tenantId, customerId)) ?? null) : null;
    await d.audit.record({ kind: 'action', what: 'assessment.attempt.submit', result: 'applied', actorId: customerId, tenantId });
    return { attemptId, status: passed ? 'passed' : 'not_passed', correct: score.correct, wrong: score.wrong, skipped: score.skipped, total: score.total, passMarkPct: attempt.pass_mark_pct, passed, lessons, certificate };
  }

  /** Saves the last answers of the body; a question not in the attempt, a question twice or an option outside 1 to 3 refuses the whole call. */
  private async saveBody(tenantId: string, attemptId: string, body: SubmitBody): Promise<void> {
    const stored = new Set((await this.deps.answers.listForAttempt(tenantId, attemptId)).map((a) => a.question_id));
    const seen = new Set<string>();
    for (const a of body?.answers ?? []) {
      const option = a?.option;
      if (!text(a?.questionId) || !stored.has(a.questionId) || seen.has(a.questionId)) throw refuseAnswers();
      if (option !== null && option !== 1 && option !== 2 && option !== 3) throw refuseAnswers();
      seen.add(a.questionId);
    }
    for (const a of body?.answers ?? []) await this.deps.answers.upsert(tenantId, attemptId, a.questionId, a.option, this.deps.now().toISOString());
  }
}
