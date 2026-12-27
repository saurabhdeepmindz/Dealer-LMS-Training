/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/vehicle-model-catalogue.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-005-BE-05
 * @story US-CUS03-005
 * @contract none
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS03-005-BE-05 | US-CUS03-005 | none | criteria none of its own (platform controls apply)
 * @class VehicleModelCatalogue
 * @owasp A03 AC-SEC-CUS-07-01
 * Control (A03): A model id not in the tenant's list is refused and nothing is saved [Reuse StrictValidationPipe, ValidationFailedException (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: it lists the tenant's vehicle models (covered first, paged and searched within the stated limits) and resolves a customer's model. A model id not in the tenant's list is refused with the standard 422 naming the field; no model, or a model that is not covered, gives the signal for general tips, which count towards the stage.
 * @dependencies VehicleModelSourcePort (ST-CUS03-005-BE-06); VehicleModelSourcePort.find (ST-CUS03-005-BE-06); ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
import { BaseException } from '@libs/common';
import type { FieldIssue } from '@libs/common';
import { ModelNotCoveredException } from '../errors/model-not-covered.exception.js';
import type { ModelNotCoveredReason } from '../errors/model-not-covered.exception.js';
import { isVehicleModelContent } from '../ports/vehicle-model-source.port.js';
import type { VehicleModel, VehicleModelContent, VehicleModelSourcePort } from '../ports/vehicle-model-source.port.js';

export interface CatalogueLimits {
  readonly maxPageSize: number;
  readonly defaultPageSize: number;
  readonly maxSearchLength: number;
}

export interface VehicleModelListInput {
  readonly tenantId: string;
  readonly limit?: number;
  readonly cursor?: string;
  readonly search?: string;
}

export interface VehicleModelPage {
  readonly models: VehicleModel[];
  readonly nextCursor: string | null;
}

export interface VehicleModelResolveInput {
  readonly tenantId: string;
  readonly modelId?: string | null;
}

/** What the lesson open shows: the model's own tips, or general tips (always available, and they count towards the stage). */
export type LessonModelChoice =
  | { readonly kind: 'model'; readonly model: VehicleModelContent; readonly countsForStage: true }
  | { readonly kind: 'general'; readonly reason: ModelNotCoveredReason; readonly countsForStage: true };

const MODEL_ID = /^[A-Za-z0-9_-]{1,64}$/;
const CURSOR = /^[0-9]{1,9}$/;
const BAD = 'VehicleModelCatalogue: the source answered something else than the contract says';

const invalid = (field: string, message: string): BaseException => {
  const issues: FieldIssue[] = [{ field, message }];
  return new BaseException('VALIDATION_FAILED', 'Some fields are not valid.', 422, issues);
};
const need = (tenantId: string): void => {
  if (typeof tenantId !== 'string' || tenantId.trim() === '') throw new Error('VehicleModelCatalogue: the tenant is missing');
};

export class VehicleModelCatalogue {
  constructor(private readonly deps: { readonly source: VehicleModelSourcePort; readonly limits: CatalogueLimits }) {}

  /** The tenant's models, covered first then by name, as id, name and covered flag; a page size, search or cursor that is not allowed is refused (422). */
  async list(input: VehicleModelListInput): Promise<VehicleModelPage> {
    need(input.tenantId);
    const { limit, offset, search } = this.page(input);
    const all = await this.deps.source.listPublished({ tenantId: input.tenantId });
    if (!Array.isArray(all) || !all.every(isVehicleModelContent)) throw new Error(BAD);
    const found = all
      .filter((m) => m.name.toLowerCase().includes(search))
      .sort((a, b) => Number(b.covered) - Number(a.covered) || a.name.localeCompare(b.name) || a.modelId.localeCompare(b.modelId))
      .map((m): VehicleModel => ({ modelId: m.modelId, name: m.name, covered: m.covered }));
    const models = found.slice(offset, offset + limit);
    return { models, nextCursor: offset + limit < found.length ? String(offset + limit) : null };
  }

  /** The covered model of the customer. No model gives ModelNotCoveredException (none), a model not covered gives it (not-covered); an id not in the tenant's list is refused (422). */
  async resolve(input: VehicleModelResolveInput): Promise<VehicleModelContent> {
    need(input.tenantId);
    const id = input.modelId;
    if (id === undefined || id === null || id === '') throw new ModelNotCoveredException('none');
    if (typeof id !== 'string' || !MODEL_ID.test(id)) throw invalid('modelId', 'The model is not valid.');
    const model = await this.deps.source.find({ tenantId: input.tenantId, modelId: id });
    if (model === undefined) throw invalid('modelId', 'The model is not in the list.');
    if (!isVehicleModelContent(model) || model.modelId !== id) throw new Error(BAD);
    if (!model.covered) throw new ModelNotCoveredException('not-covered');
    return model;
  }

  /** What the lesson open shows: the model's tips, or general tips when the signal says so. Other refusals pass through. */
  async openLesson(input: VehicleModelResolveInput): Promise<LessonModelChoice> {
    try {
      return { kind: 'model', model: await this.resolve(input), countsForStage: true };
    } catch (e) {
      if (e instanceof ModelNotCoveredException) return { kind: 'general', reason: e.reason, countsForStage: true };
      throw e;
    }
  }

  private page(input: VehicleModelListInput): { limit: number; offset: number; search: string } {
    const { maxPageSize, defaultPageSize, maxSearchLength } = this.deps.limits;
    const limit = input.limit === undefined ? defaultPageSize : input.limit;
    if (typeof limit !== 'number' || !Number.isInteger(limit) || limit < 1 || limit > maxPageSize) throw invalid('limit', `The page size must be a whole number from 1 to ${maxPageSize}.`);
    if (input.search !== undefined && (typeof input.search !== 'string' || input.search.length > maxSearchLength)) throw invalid('search', `The search may have at most ${maxSearchLength} characters.`);
    if (input.cursor !== undefined && (typeof input.cursor !== 'string' || !CURSOR.test(input.cursor))) throw invalid('cursor', 'The cursor is not valid.');
    return { limit, offset: input.cursor === undefined ? 0 : Number(input.cursor), search: (input.search ?? '').trim().toLowerCase() };
  }
}
