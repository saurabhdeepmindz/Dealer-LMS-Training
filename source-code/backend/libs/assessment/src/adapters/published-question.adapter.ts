/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/adapters/published-question.adapter.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS06-005-BE-07
 * @story US-CUS06-005
 * @contract none
 * @slice 5  @action new  @kind adapter
 */
import { isDrawableQuestion, isQuestionKey, isQuestionView } from '../ports/question-reader.port.js';
import type { DrawableQuestion, QuestionKey, QuestionReaderPort, QuestionRef, QuestionView, VehicleTypes } from '../ports/question-reader.port.js';

/** What the question bank's reader (LLD-EPIC-CNT-02, not built yet) will give; rows are read as unknown and checked here. */
export interface PublishedQuestionSource {
  count(tenantId: string, vehicleTypes: VehicleTypes): Promise<number>;
  drawable(tenantId: string, vehicleTypes: VehicleTypes, language: string): Promise<readonly unknown[]>;
  byVersions(tenantId: string, refs: readonly QuestionRef[], language: string): Promise<readonly unknown[]>;
  keysFor(tenantId: string, refs: readonly QuestionRef[]): Promise<readonly unknown[]>;
}

const notValid = (what: string): Error => new Error(`PublishedQuestionAdapter: ${what} from the question bank is not valid`);

const needTenant = (tenantId: unknown): void => {
  if (typeof tenantId !== 'string' || tenantId.trim() === '') throw new Error('PublishedQuestionAdapter: a tenant is needed');
};

/**
 * Class RTM: ST-CUS06-005-BE-07 | US-CUS06-005 | none | criteria AC-SEC-CUS-06-X-04
 * @class PublishedQuestionAdapter
 * In plain words: Binds QuestionReaderPort to the question bank's reader. It checks every row it gets (fails closed), copies only the known fields so a right option can never ride out on a question that is shown, and is the door only ScoringService uses for keys.
 * @dependencies ScoringService.score (ST-CUS06-005-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PublishedQuestionAdapter implements QuestionReaderPort {
  constructor(private readonly source: PublishedQuestionSource) {}

  async count(tenantId: string, vehicleTypes: VehicleTypes): Promise<number> {
    needTenant(tenantId);
    const n = await this.source.count(tenantId, vehicleTypes);
    if (!Number.isInteger(n) || n < 0) throw notValid('a count');
    return n;
  }

  async drawable(tenantId: string, vehicleTypes: VehicleTypes, language: string): Promise<DrawableQuestion[]> {
    needTenant(tenantId);
    const rows = await this.source.drawable(tenantId, vehicleTypes, language);
    return rows.map((r) => {
      if (!isDrawableQuestion(r)) throw notValid('a drawable question');
      return { questionId: r.questionId, version: r.version, lessonId: r.lessonId };
    });
  }

  async byVersions(tenantId: string, refs: readonly QuestionRef[], language: string): Promise<QuestionView[]> {
    needTenant(tenantId);
    if (refs.length === 0) return [];
    const rows = await this.source.byVersions(tenantId, refs, language);
    return rows.map((r) => {
      const v = r as Record<string, unknown>;
      const clean = { ...v };
      delete clean.rightOption;
      if (!isQuestionView(clean)) throw notValid('a question');
      return { questionId: clean.questionId, version: clean.version, lessonId: clean.lessonId, text: clean.text, options: [clean.options[0], clean.options[1], clean.options[2]] as [string, string, string], pictureId: clean.pictureId ?? null };
    });
  }

  async keysFor(tenantId: string, refs: readonly QuestionRef[]): Promise<QuestionKey[]> {
    needTenant(tenantId);
    if (refs.length === 0) return [];
    const rows = await this.source.keysFor(tenantId, refs);
    return rows.map((r) => {
      if (!isQuestionKey(r)) throw notValid('a key');
      return { questionId: r.questionId, version: r.version, rightOption: r.rightOption };
    });
  }
}
