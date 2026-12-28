/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/tests/tenancy/assessment.tenancy.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-007-BE-20
 * @story US-CUS06-007
 * @contract none
 * @slice 7  @action new  @kind test
 */
import { TenantContext } from '@libs/database';
import { InMemoryQuizAnswerRepository } from '../../libs/assessment/src/repositories/quiz-answer/index.js';
import { InMemoryQuizAttemptRepository } from '../../libs/assessment/src/repositories/quiz-attempt/index.js';
import { InMemoryQuizAttemptLessonRepository } from '../../libs/assessment/src/repositories/quiz-attempt-lesson/index.js';
import type { ProbeResource, ProbeScope, RunAs } from './tenancy-probe.js';

export interface AssessmentTenancyWorld {
  readonly runAs: RunAs;
  readonly resources: ProbeResource[];
  readonly errors: string[];
  readonly attempts: InMemoryQuizAttemptRepository;
  readonly answers: InMemoryQuizAnswerRepository;
  readonly lessons: InMemoryQuizAttemptLessonRepository;
}

const attemptRow = (tenantId: string, id: string) => ({
  id, tenant_id: tenantId, customer_id: `cu-${id}`, status: 'in_progress' as const, question_count: 10, pass_mark_pct: 70, language: 'en', started_at: '2027-01-10T09:00:00.000Z',
  submitted_at: null, correct_count: null, wrong_count: null, skipped_count: null, passed: null,
});

/**
 * Class RTM: ST-CUS06-007-BE-20 | US-CUS06-007 | none | criteria AC-SEC-CUS-06-X-02, AC-SEC-CUS-12-02
 * @class AssessmentTenancyEntries
 * In plain words: Puts quiz_attempt, quiz_answer and quiz_attempt_lesson on the tenancy probe: a caller of tenant B reads and changes nothing of tenant A, and a customer reads nothing of another customer.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class AssessmentTenancyEntries {
  register(parts: { attempts?: InMemoryQuizAttemptRepository; answers?: InMemoryQuizAnswerRepository; lessons?: InMemoryQuizAttemptLessonRepository } = {}): AssessmentTenancyWorld {
    const attempts = parts.attempts ?? new InMemoryQuizAttemptRepository();
    const answers = parts.answers ?? new InMemoryQuizAnswerRepository((t, id) => attempts.customerOf(t, id));
    const lessons = parts.lessons ?? new InMemoryQuizAttemptLessonRepository();
    const context = new TenantContext();
    const runAs: RunAs = (scope: ProbeScope, work) => context.run({ tenantId: scope.tenantId, unitId: scope.unitId }, work);
    const errors: string[] = [];
    const guard = async <T>(work: () => Promise<T>, fallback: T): Promise<T> => {
      try {
        return await work();
      } catch (error) {
        errors.push(error instanceof Error ? error.message : String(error));
        return fallback;
      }
    };
    const planter = new Map<string, string>();
    let n = 0;
    const attempt: ProbeResource = {
      name: 'quiz_attempt',
      async plant(scope) {
        const id = `qat-${(n += 1)}`;
        await attempts.insert(scope.tenantId, attemptRow(scope.tenantId, id));
        planter.set(id, scope.tenantId);
        return id;
      },
      read: (id) => guard(async () => attempts.findOwned(context.requireTenant(), `cu-${id}`, id), undefined),
      write: (id) => guard(async () => (await attempts.close(context.requireTenant(), `cu-${id}`, id)) > 0, false),
      value: async (id) => (await attempts.findOwned(planter.get(id) ?? '', `cu-${id}`, id))?.status,
    };
    const answer: ProbeResource = {
      name: 'quiz_answer',
      async plant(scope) {
        const id = `ans-${(n += 1)}`;
        await answers.insertDrawn(scope.tenantId, [{ id, tenant_id: scope.tenantId, attempt_id: `att-${id}`, question_id: `que-${id}`, question_version: 1, number: 1, option_chosen: 1, skipped: false, answered_at: '2027-01-10T09:05:00.000Z' }]);
        planter.set(id, scope.tenantId);
        return id;
      },
      read: (id) => guard(async () => ((await answers.listForAttempt(context.requireTenant(), `att-${id}`)).length > 0 ? 'row' : undefined), undefined),
      write: (id) => guard(async () => (await answers.upsert(context.requireTenant(), `att-${id}`, `que-${id}`, 3, '2027-01-10T09:06:00.000Z')) > 0, false),
      value: async (id) => String((await answers.listForAttempt(planter.get(id) ?? '', `att-${id}`))[0]?.option_chosen),
    };
    const lesson: ProbeResource = {
      name: 'quiz_attempt_lesson',
      async plant(scope) {
        const id = `les-${(n += 1)}`;
        await lessons.insertMany(scope.tenantId, [{ id, tenant_id: scope.tenantId, attempt_id: `att-${id}`, lesson_id: `lesson-${id}`, question_count: 2 }]);
        planter.set(id, scope.tenantId);
        return id;
      },
      read: (id) => guard(async () => ((await lessons.listForAttempt(context.requireTenant(), `att-${id}`)).length > 0 ? 'row' : undefined), undefined),
      // The only change a caller can make is to add rows for itself: the owner's rows must stay as they were.
      write: (id) => guard(async () => {
        const owner = planter.get(id) ?? '';
        const before = (await lessons.listForAttempt(owner, `att-${id}`)).length;
        await lessons.insertMany(context.requireTenant(), [{ id: `${id}-x${(n += 1)}`, tenant_id: context.requireTenant(), attempt_id: `att-${id}`, lesson_id: `other-${n}`, question_count: 1 }]);
        return (await lessons.listForAttempt(owner, `att-${id}`)).length !== before;
      }, false),
      value: async (id) => String((await lessons.listForAttempt(planter.get(id) ?? '', `att-${id}`)).length),
    };
    return { runAs, resources: [attempt, answer, lesson], errors, attempts, answers, lessons };
  }
}
