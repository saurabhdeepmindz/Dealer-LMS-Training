/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/result.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-006-BE-03
 * @story US-CUS06-006
 * @contract none
 * @slice 6  @action new  @kind service
 */
import { AttemptNotFoundException } from '../errors/attempt-not-found.exception.js';
import type { CertificateIssuerPort, IssuedCertificate } from '../ports/certificate-issuer.port.js';
import type { LessonTitleReaderPort } from '../ports/lesson-title-reader.port.js';
import type { QuizAttemptRepository } from '../repositories/quiz-attempt/contract.js';
import type { QuizAttemptLessonRepository } from '../repositories/quiz-attempt-lesson/contract.js';

/** A lesson to look at again: id, title (null when the lesson has none in the language) and how many missed questions belong to it. */
export interface LessonToLookAt {
  readonly lessonId: string;
  readonly title: string | null;
  readonly questionCount: number;
}

/** The stored result of one submitted attempt: numbers, flags, ids and lesson titles only. */
export interface AttemptResult {
  readonly attemptId: string;
  readonly status: 'passed' | 'not_passed';
  readonly correct: number;
  readonly wrong: number;
  readonly skipped: number;
  readonly total: number;
  readonly passMarkPct: number;
  readonly passed: boolean;
  readonly lessons: readonly LessonToLookAt[];
  readonly certificate: IssuedCertificate | null;
}

export interface ResultDeps {
  readonly attempts: Pick<QuizAttemptRepository, 'findOwned'>;
  readonly lessons: Pick<QuizAttemptLessonRepository, 'listForAttempt'>;
  readonly titles: Pick<LessonTitleReaderPort, 'titles'>;
  readonly certificates: Pick<CertificateIssuerPort, 'currentFor'>;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * Class RTM: ST-CUS06-006-BE-03 | US-CUS06-006 | none | criteria AC-SEC-CUS-12-02
 * @class ResultService
 * @owasp A01 AC-SEC-CUS-12-02
 * Control (A01): A result of another customer's attempt - when it is requested : it is refused and nothing is returned. [Reuse BaseModel (LLD-EPIC-PLT-01)]
 * In plain words: Reads the stored result of the customer's own submitted attempt: counts, pass mark used, passed flag, the lessons to look at again and the certificate when one was issued. It reads what was stored; it works nothing out and holds no key.
 * @dependencies QuizAttemptRepository.findOwned (ST-CUS06-007-BE-07); QuizAttemptLessonRepository.listForAttempt (ST-CUS06-007-BE-09); LessonTitleReaderPort.titles (ST-CUS06-005-BE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ResultService {
  constructor(private readonly deps: ResultDeps) {}

  async read(tenantId: string, customerId: string, attemptId: string): Promise<AttemptResult> {
    if (!text(tenantId)) throw new Error('ResultService.read: a tenant is needed');
    if (!text(customerId)) throw new Error('ResultService.read: a customer is needed');
    if (!text(attemptId)) throw new Error('ResultService.read: an attempt is needed');
    const d = this.deps;
    const attempt = await d.attempts.findOwned(tenantId, customerId, attemptId);
    if (!attempt || !attempt.isScored() || attempt.correct_count === null || attempt.wrong_count === null || attempt.skipped_count === null || attempt.passed === null) throw new AttemptNotFoundException('no scored attempt for this customer');
    const rows = await d.lessons.listForAttempt(tenantId, attemptId);
    const titles = rows.length > 0 ? await d.titles.titles(tenantId, rows.map((r) => r.lesson_id), attempt.language) : [];
    return {
      attemptId,
      status: attempt.passed ? 'passed' : 'not_passed',
      correct: attempt.correct_count,
      wrong: attempt.wrong_count,
      skipped: attempt.skipped_count,
      total: attempt.question_count,
      passMarkPct: attempt.pass_mark_pct,
      passed: attempt.passed,
      lessons: rows.map((r) => ({ lessonId: r.lesson_id, title: titles.find((t) => t.lessonId === r.lesson_id)?.title ?? null, questionCount: r.question_count })),
      certificate: attempt.passed ? await d.certificates.currentFor(tenantId, customerId) : null,
    };
  }
}
