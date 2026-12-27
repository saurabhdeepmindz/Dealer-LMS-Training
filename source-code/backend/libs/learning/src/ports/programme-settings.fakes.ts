/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/ports/programme-settings.fakes.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-001-BE-12
 * @story US-CUS03-001
 * @contract none
 * @slice 1  @action new  @kind fake
 */
import type { ProgrammeSettings, ProgrammeSettingsInput, ProgrammeSettingsPort } from './programme-settings.port.js';

/** What a tenant has when nothing was seeded: the safe default (unlock in order, no later-phase module on). */
const DEFAULT_SETTINGS: ProgrammeSettings = { unlockInOrder: true, modulesOn: [], modelsCovered: [] };

/**
 * Class RTM: ST-CUS03-001-BE-12 | US-CUS03-001 | none (test) | criteria none of its own (platform controls apply)
 * @class InMemoryProgrammeSettings
 * In plain words: A stand-in for ProgrammeSettingsPort, used by tests until the tenant epic gives the real class. It holds the settings given to `seed` per tenant and
 * answers the safe default for any other tenant. `failNext` makes the next call fail once; `answerNext` gives one chosen answer, so a test can show that a caller refuses
 * a bad answer.
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryProgrammeSettings implements ProgrammeSettingsPort {
  private readonly held = new Map<string, ProgrammeSettings>();
  private failure: Error | undefined;
  private next: { readonly answer: ProgrammeSettings } | undefined;

  /** Fills the stand-in with the settings of one tenant. */
  seed(tenantId: string, settings: ProgrammeSettings): void {
    this.held.set(tenantId, structuredClone(settings));
  }

  /** The next call fails once with this error. */
  failNext(error: Error): void {
    this.failure = error;
  }

  /** The next call gives this answer once, whatever it is. */
  answerNext(answer: ProgrammeSettings): void {
    this.next = { answer };
  }

  async read(input: ProgrammeSettingsInput): Promise<ProgrammeSettings> {
    if (this.failure) {
      const error = this.failure;
      this.failure = undefined;
      throw error;
    }
    if (this.next) {
      const { answer } = this.next;
      this.next = undefined;
      return answer;
    }
    return structuredClone(this.held.get(input.tenantId) ?? DEFAULT_SETTINGS);
  }
}
