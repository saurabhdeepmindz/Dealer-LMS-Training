/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/policies/layout-schema.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-007-BE-04
 * @story US-INT02-007
 * @contract none
 * @slice 7  @action ValidationFailedException  @kind policy
 */

/**
 * Class RTM: ST-INT02-007-BE-04 | US-INT02-007 | none | criteria none of its own (platform controls apply)
 * @class LayoutSchemaPolicy
 * In plain words: Keeps one rule of the story (tenant Administrator gets the default file layout and may use its own (Later phase)) in one small place, so that the services stay short. In short: each column has a name, a header text and a required flag.
 * @dependencies ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LayoutSchemaPolicy {

  /**
   * @story US-INT02-007  @contract none  @subtask ST-INT02-007-BE-04
   * In plain words: each column has a name, a header text and a required flag.
   * @dependencies ValidationFailedException (LLD-EPIC-PLT-01, ST-PLT01-002-BE-07)
   */
  validate(): void {
    // TODO: 1 Each column has a name, a header text and a required flag.
    // TODO: 2 The five required fields (Customer ID, name, phone number, vehicle model, dealer) are
    //       present, the types and lengths are right and no column maps to progress, result, certificate,
    //       consent or language.
    // TODO: 3 Collect every broken field into ValidationFailedException; save nothing.
  }
}
