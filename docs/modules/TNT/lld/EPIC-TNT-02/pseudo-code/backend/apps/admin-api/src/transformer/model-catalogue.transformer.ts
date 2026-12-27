/**
 * @lld EPIC-TNT-02 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-02/LLD-EPIC-TNT-02-models-limits-metering-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-02/pseudo-code/backend/apps/admin-api/src/transformer/model-catalogue.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT02-001-BE-03
 * @story US-TNT02-001
 * @contract API-PLT-07
 * @slice 1  @action new  @kind transformer
 */

/**
 * Class RTM: ST-TNT02-001-BE-03 | US-TNT02-001 | API-PLT-07 | criteria none of its own (platform controls apply)
 * @class ModelCatalogueTransformer
 * In plain words: Builds the answer of API-PLT-07 and sends back only the fields of the contract, so that no secret or personal data leaves the server.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ModelCatalogueTransformer {

  /**
   * @story US-TNT02-001  @contract API-PLT-07  @subtask ST-TNT02-001-BE-03
   * In plain words: return only what the contract answers: 200 {data:{answerEngines:[item], speechToText:[item], textToSpeech:[item], avatars:[item], defaultSet:{answerEngine, speechIn, speechOut, avatar, ...
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toCatalogue(): void {
    // TODO: Return only what the contract answers: 200 {data:{answerEngines:[item],
    //       speechToText:[item], textToSpeech:[item], avatars:[item], defaultSet:{answerEngine, speechIn,
    //       speechOut, avatar, fallbackModel}, voiceLengthSeconds, version}}; an item is {id, name,
    //       qualityTier, costTier, inDefaultSet} (suggested shape)
    // TODO: Leave out every secret and every personal field (ResponseMapper rules); no stored value is
    //       copied as it is.
  }
}
