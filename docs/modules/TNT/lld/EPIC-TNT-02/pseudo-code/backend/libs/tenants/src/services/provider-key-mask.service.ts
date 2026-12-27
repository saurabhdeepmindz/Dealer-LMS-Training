/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/libs/tenants/src/services/provider-key-mask.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-002-BE-05
 * @story US-TNT02-002
 * @contract none
 * @slice 2  @action new  @kind service
 */

/**
 * Class RTM: ST-TNT02-002-BE-05 | US-TNT02-002 | none | criteria AC-SEC-TNT02-45-03
 * @class ProviderKeyMask
 * @owasp A02 AC-SEC-TNT02-45-03
 * Control (A02): A provider key is never shown in full: at most its last four characters [New: epic-specific mask; logs also use LogMasker (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform administrator maps a tenant to the default set or its own set (phase 1). In short: return at most the last four characters of a stored key; never the whole key in a response, a log line or a screen (logs also pass LogMasker and the field is on SensitiveFieldList).
 * @dependencies LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02); SensitiveFieldList (LLD-EPIC-PLT-01, ST-PLT01-011-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProviderKeyMask {

  /**
   * @story US-TNT02-002  @contract none  @subtask ST-TNT02-002-BE-05
   * In plain words: return at most the last four characters of a stored key; never the whole key in a response, a log line or a screen (logs also pass LogMasker and the field is on SensitiveFieldList).
   * @dependencies LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02); SensitiveFieldList (LLD-EPIC-PLT-01, ST-PLT01-011-BE-01)
   */
  show(): void {
    // TODO: Return at most the last four characters of a stored key; never the whole key in a
    //       response, a log line or a screen (logs also pass LogMasker and the field is on
    //       SensitiveFieldList).
  }
}
