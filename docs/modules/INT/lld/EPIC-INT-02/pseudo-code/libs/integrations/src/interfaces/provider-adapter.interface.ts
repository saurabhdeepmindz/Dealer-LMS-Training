/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/interfaces/provider-adapter.interface.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-001-BE-04
 * @story US-INT02-001
 * @contract none
 * @slice 1  @action -  @kind service
 */

/**
 * Class RTM: ST-INT02-001-BE-04 | US-INT02-001 | none | criteria none of its own (platform controls apply)
 * @class ProviderAdapter
 * In plain words: The one standard port every adapter fulfils.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProviderAdapter {

  /**
   * @story US-INT02-001  @contract none  @subtask ST-INT02-001-BE-04
   * In plain words: input: the tenant's saved settings and a time limit. Answer: pass, or fail with a safe reason such as 'login refused' or 'no answer'.
   * @dependencies none
   */
  check(): void {
    // TODO: 1 Input: the tenant's saved settings and a time limit. Answer: pass, or fail with a safe
    //       reason such as 'login refused' or 'no answer'.
    // TODO: 2 Never sends a customer message and never returns a secret or a provider text as it is.
  }
}
