/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/vehicle-model-source.port.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-005-BE-06
 * @story US-CUS03-005
 * @contract none
 * @slice 5  @action new  @kind port
 */

/**
 * Class RTM: ST-CUS03-005-BE-06 | US-CUS03-005 | none | criteria none of its own (platform controls apply)
 * @class VehicleModelSourcePort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented over VehicleModelService of EPIC-CNT-03; tests use InMemoryVehicleModelSource.
 * @dependencies InMemoryVehicleModelSource (ST-CUS03-005-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface VehicleModelSourceInput {
  /** The tenant of the verified session. */
  readonly tenantId: string;
}

export interface VehicleModelFindInput extends VehicleModelSourceInput {
  /** The model identifier to look up; a model of another tenant is never found. */
  readonly modelId: string;
}

/** One vehicle model of the tenant as the list shows it: the covered flag says whether the tenant has tips for it. */
export interface VehicleModel {
  readonly modelId: string;
  readonly name: string;
  readonly covered: boolean;
}

/** One point of a model with its note (tenant content). */
export interface VehicleModelPoint {
  readonly title: string;
  readonly note: string;
}

/** A model with its content: a picture reference (the picture itself stays with the content epic) and the points, each with a note. */
export interface VehicleModelContent extends VehicleModel {
  readonly pictureId?: string;
  readonly points?: readonly VehicleModelPoint[];
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const only = (v: object, keys: readonly string[]): boolean => Object.keys(v).every((k) => keys.includes(k));
const isPoint = (p: unknown): p is VehicleModelPoint => isObject(p) && only(p, ['title', 'note']) && text(p.title) && text(p.note);

/** True when the value is an id, a name and a covered flag and nothing more. */
export const isVehicleModel = (v: unknown): v is VehicleModel => isObject(v) && only(v, ['modelId', 'name', 'covered']) && text(v.modelId) && text(v.name) && typeof v.covered === 'boolean';

/** True when the value is a model that may also carry a picture reference and points that each have a note. */
export const isVehicleModelContent = (v: unknown): v is VehicleModelContent =>
  isObject(v) && only(v, ['modelId', 'name', 'covered', 'pictureId', 'points']) && text(v.modelId) && text(v.name) && typeof v.covered === 'boolean' && (v.pictureId === undefined || text(v.pictureId)) && (v.points === undefined || (Array.isArray(v.points) && v.points.every(isPoint)));

export interface VehicleModelSourcePort {
  /** The vehicle models the tenant published, in no particular order. */
  listPublished(input: VehicleModelSourceInput): Promise<VehicleModelContent[]>;

  /** One model of this tenant, or undefined when there is none (unknown, or a model of another tenant). */
  find(input: VehicleModelFindInput): Promise<VehicleModelContent | undefined>;
}
