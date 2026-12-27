/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/vehicle-model-source.fakes.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-005-BE-07
 * @story US-CUS03-005
 * @contract none
 * @slice 5  @action new  @kind fake
 */

/**
 * Class RTM: ST-CUS03-005-BE-07 | US-CUS03-005 | none | criteria none of its own (platform controls apply)
 * @class InMemoryVehicleModelSource
 * In plain words: A stand-in for VehicleModelSourcePort, used by tests until the owner epic gives the real class. It holds the models given to `seed` for each tenant and answers an empty list for any other tenant. `failNext` makes the next call fail once; `answerNext` gives one chosen answer, so a test can show that a caller refuses a bad answer.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
import type { VehicleModelContent, VehicleModelFindInput, VehicleModelSourceInput, VehicleModelSourcePort } from './vehicle-model-source.port.js';
import { isVehicleModelContent } from './vehicle-model-source.port.js';

export class InMemoryVehicleModelSource implements VehicleModelSourcePort {
  private readonly held = new Map<string, VehicleModelContent[]>();
  private failure: Error | undefined;
  private next: { readonly list?: VehicleModelContent[]; readonly found?: VehicleModelContent | undefined } | undefined;

  /** Fills the stand-in with the models of one tenant; a model that is not as the contract says, or an id given twice, is refused. */
  seed(tenantId: string, models: readonly VehicleModelContent[]): void {
    if (typeof tenantId !== 'string' || tenantId.trim() === '') throw new Error('InMemoryVehicleModelSource.seed: the tenant is missing');
    if (!models.every(isVehicleModelContent)) throw new Error('InMemoryVehicleModelSource.seed: a model is not as the contract says');
    if (new Set(models.map((m) => m.modelId)).size !== models.length) throw new Error('InMemoryVehicleModelSource.seed: a model id is given twice');
    this.held.set(tenantId, structuredClone([...models]));
  }

  /** The next call fails once with this error. */
  failNext(error: Error): void {
    this.failure = error;
  }

  /** The next call gives this answer once (`list` for listPublished, `found` for find), whatever it is. */
  answerNext(answer: { readonly list?: VehicleModelContent[]; readonly found?: VehicleModelContent | undefined }): void {
    this.next = answer;
  }

  async listPublished(input: VehicleModelSourceInput): Promise<VehicleModelContent[]> {
    this.maybeFail();
    if (this.next && 'list' in this.next) {
      const { list } = this.next;
      this.next = undefined;
      return list as VehicleModelContent[];
    }
    return structuredClone(this.held.get(input.tenantId) ?? []);
  }

  async find(input: VehicleModelFindInput): Promise<VehicleModelContent | undefined> {
    this.maybeFail();
    if (this.next && 'found' in this.next) {
      const { found } = this.next;
      this.next = undefined;
      return found;
    }
    return structuredClone((this.held.get(input.tenantId) ?? []).find((m) => m.modelId === input.modelId));
  }

  private maybeFail(): void {
    if (!this.failure) return;
    const error = this.failure;
    this.failure = undefined;
    throw error;
  }
}
