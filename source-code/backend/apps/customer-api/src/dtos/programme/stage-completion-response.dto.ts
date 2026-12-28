/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/stage-completion-response.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-006-BE-02
 * @story US-CUS03-006
 * @contract API-PRG-06
 * @slice 6  @action new  @kind dto
 */
import type { StageSummary } from '@libs/learning';

/**
 * Class RTM: ST-CUS03-006-BE-02 | US-CUS03-006 | API-PRG-06 | criteria none of its own (platform controls apply)
 * @class StageCompletionResponseDto
 * In plain words: Names the fields of the answer of API-PRG-06: the finished stage, its order, the tips seen and total, the three stage states, the next step and, for the Assessment only, the quiz result, the retake flag and the assistant first name; and nothing else. `matches` is the check the transformer makes before anything leaves.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export type StageCompletionResponseData = StageSummary;

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const only = (v: object, keys: readonly string[]): boolean => Object.keys(v).every((k) => keys.includes(k));
const all = (v: Record<string, unknown>, keys: readonly string[]): boolean => keys.every((k) => k in v);
const text = (v: unknown): v is string => typeof v === 'string';
const num = (v: unknown): v is number => typeof v === 'number';

export class StageCompletionResponseDto {
  static readonly FIELDS: readonly string[] = Object.freeze(['stageId', 'order', 'tipsSeen', 'tipsTotal', 'stages', 'next', 'result', 'retake', 'assistant']);
  static readonly STAGE_FIELDS: readonly string[] = Object.freeze(['stageId', 'name', 'state']);
  static readonly NEXT_FIELDS: readonly string[] = Object.freeze(['kind', 'stageId', 'label']);
  static readonly RESULT_FIELDS: readonly string[] = Object.freeze(['score', 'passMark', 'passed']);
  /** The result may also say out of how many questions the score is. */
  static readonly RESULT_ALLOWED: readonly string[] = Object.freeze(['score', 'passMark', 'passed', 'total']);

  /** True when the answer holds exactly the fields of the contract (the optional ones only for the Assessment) and nothing else. */
  static matches(v: unknown): v is StageCompletionResponseData {
    const d = StageCompletionResponseDto;
    if (!isObject(v) || !only(v, d.FIELDS) || !all(v, ['stageId', 'order', 'tipsSeen', 'tipsTotal', 'stages', 'next'])) return false;
    if (!text(v.stageId) || !num(v.order) || !num(v.tipsSeen) || !num(v.tipsTotal)) return false;
    if (!Array.isArray(v.stages) || !v.stages.every(d.isStage) || !d.isNext(v.next)) return false;
    if (v.result !== undefined && !d.isResult(v.result)) return false;
    if (v.retake !== undefined && typeof v.retake !== 'boolean') return false;
    return v.assistant === undefined || (isObject(v.assistant) && only(v.assistant, ['firstName']) && text(v.assistant.firstName));
  }

  private static isStage(s: unknown): boolean {
    return isObject(s) && only(s, StageCompletionResponseDto.STAGE_FIELDS) && all(s, StageCompletionResponseDto.STAGE_FIELDS) && text(s.stageId) && text(s.name) && ['locked', 'open', 'done'].includes(s.state as string);
  }

  private static isNext(n: unknown): boolean {
    return isObject(n) && only(n, StageCompletionResponseDto.NEXT_FIELDS) && all(n, StageCompletionResponseDto.NEXT_FIELDS) && ['stage', 'assessment', 'result', 'certificate'].includes(n.kind as string) && text(n.stageId) && text(n.label);
  }

  private static isResult(r: unknown): boolean {
    return isObject(r) && only(r, StageCompletionResponseDto.RESULT_ALLOWED) && all(r, StageCompletionResponseDto.RESULT_FIELDS) && (r.total === undefined || num(r.total)) && num(r.score) && num(r.passMark) && typeof r.passed === 'boolean';
  }
}
