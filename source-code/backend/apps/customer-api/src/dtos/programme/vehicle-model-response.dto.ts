/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/apps/customer-api/src/dtos/programme/vehicle-model-response.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-005-BE-03
 * @story US-CUS03-005
 * @contract API-PRG-05
 * @slice 5  @action new  @kind dto
 */

/**
 * Class RTM: ST-CUS03-005-BE-03 | US-CUS03-005 | API-PRG-05 | criteria none of its own (platform controls apply)
 * @class VehicleModelResponseDto
 * In plain words: Names the fields of the answer of API-PRG-05: the models (id, name, covered flag) and the next cursor, and nothing else.
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface VehicleModelResponseData {
  readonly models: ReadonlyArray<{ readonly modelId: string; readonly name: string; readonly covered: boolean }>;
  readonly nextCursor: string | null;
}

const only = (v: object, keys: readonly string[]): boolean => Object.keys(v).every((k) => keys.includes(k));
const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

export class VehicleModelResponseDto {
  static readonly FIELDS: readonly string[] = Object.freeze(['models', 'nextCursor']);
  static readonly MODEL_FIELDS: readonly string[] = Object.freeze(['modelId', 'name', 'covered']);

  /** True when the answer holds exactly the models (id, name, covered flag) and the next cursor, and nothing else. */
  static matches(v: unknown): v is VehicleModelResponseData {
    if (!isObject(v) || !only(v, VehicleModelResponseDto.FIELDS) || !VehicleModelResponseDto.FIELDS.every((f) => f in v)) return false;
    if (v.nextCursor !== null && typeof v.nextCursor !== 'string') return false;
    return Array.isArray(v.models) && v.models.every((m: unknown) => isObject(m) && only(m, VehicleModelResponseDto.MODEL_FIELDS) && VehicleModelResponseDto.MODEL_FIELDS.every((f) => f in m) && typeof m.modelId === 'string' && typeof m.name === 'string' && typeof m.covered === 'boolean');
  }
}
