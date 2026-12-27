/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/programme-response.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-001-BE-03
 * @story US-CUS03-001
 * @contract API-PRG-01
 * @slice 1  @action new  @kind dto
 */
/** The answer of API-PRG-01 as it leaves the server. */
export interface ProgrammeResponseData {
  readonly version: number;
  readonly unlockInOrder: boolean;
  readonly stages: ReadonlyArray<{
    readonly stageId: string;
    readonly name: string;
    readonly order: number;
    readonly minutes?: number;
    readonly hidden: boolean;
    readonly parts: ReadonlyArray<{ readonly partId: string; readonly name: string; readonly order: number }>;
  }>;
  readonly modules: readonly string[];
}

const only = (v: object, keys: readonly string[]): boolean => Object.keys(v).every((k) => keys.includes(k));
const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/**
 * Class RTM: ST-CUS03-001-BE-03 | US-CUS03-001 | API-PRG-01 | criteria none of its own (platform controls apply)
 * @class ProgrammeResponseDto
 * In plain words: Names the fields of the answer of API-PRG-01: the version, the unlock switch, the stages with their parts and the later-phase modules that are on. Only
 * these fields leave the server; the programme is the same for every customer of the tenant, so no customer state is in it. `matches` checks an answer against the list.
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgrammeResponseDto {
  static readonly FIELDS: readonly string[] = Object.freeze(['version', 'unlockInOrder', 'stages', 'modules']);
  static readonly STAGE_FIELDS: readonly string[] = Object.freeze(['stageId', 'name', 'order', 'minutes', 'hidden', 'parts']);
  static readonly PART_FIELDS: readonly string[] = Object.freeze(['partId', 'name', 'order']);
  /** The programme belongs to one tenant, so a shared cache must not keep it; the browser re-checks the tag each time. */
  static readonly CACHE_CONTROL = 'private, max-age=0, must-revalidate';

  /** True when the answer holds exactly the fields of the list (the minutes of a stage are optional) and nothing else. */
  static matches(v: unknown): v is ProgrammeResponseData {
    if (!isObject(v) || !only(v, ProgrammeResponseDto.FIELDS) || !ProgrammeResponseDto.FIELDS.every((f) => f in v && v[f] !== undefined)) return false;
    return Array.isArray(v.stages) && v.stages.every((s: unknown) => ProgrammeResponseDto.stageMatches(s));
  }

  private static stageMatches(s: unknown): boolean {
    if (!isObject(s) || !only(s, ProgrammeResponseDto.STAGE_FIELDS)) return false;
    if (!ProgrammeResponseDto.STAGE_FIELDS.every((f) => f === 'minutes' || (f in s && s[f] !== undefined))) return false;
    return Array.isArray(s.parts) && s.parts.every((p: unknown) => isObject(p) && only(p, ProgrammeResponseDto.PART_FIELDS) && ProgrammeResponseDto.PART_FIELDS.every((f) => f in p));
  }
}
