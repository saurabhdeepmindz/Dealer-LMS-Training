/**
 * @lld EPIC-TEN-01 v0.1
 * @lld-file docs/modules/TEN/lld/EPIC-TEN-01/LLD-EPIC-TEN-01-branding-programme-settings-v0.1.md
 * @pseudo-source docs/modules/TEN/lld/EPIC-TEN-01/pseudo-code/backend/apps/admin-api/src/transformer/branding.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TEN01-002-BE-12
 * @story US-TEN01-002
 * @contract API-SET-01, API-SET-02
 * @slice 2  @action new  @kind transformer  @phase 1
 */

/**
 * Class RTM: ST-TEN01-002-BE-12 | US-TEN01-002 | API-SET-01, API-SET-02 | criteria none of its own (platform controls apply)
 * @class BrandingTransformer
 * In plain words: Builds the answer of API-SET-01, API-SET-02 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class BrandingTransformer {

  /**
   * @story US-TEN01-002  @contract API-SET-01, API-SET-02  @subtask ST-TEN01-002-BE-12
   * In plain words: return only what the contract answers: 200 {data:{tenantName, programmeName, logoFileId, logoAddress, primaryColour, contrastRatio, certificateTitle, certificateWording, welcomeText:{en, ...
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toBranding(): void {
    // TODO: Return only what the contract answers: 200 {data:{tenantName, programmeName, logoFileId,
    //       logoAddress, primaryColour, contrastRatio, certificateTitle, certificateWording,
    //       welcomeText:{en, hi}, languageFirst, customersMaySwitch, version, savedAt}} (suggested shape)
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }
}
