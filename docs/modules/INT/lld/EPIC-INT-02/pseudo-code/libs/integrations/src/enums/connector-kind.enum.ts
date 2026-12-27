/**
 * @lld EPIC-INT-02 v0.1
 * @lld-file docs/modules/INT/lld/EPIC-INT-02/LLD-EPIC-INT-02-connectors-id-file-import-v0.1.md
 * @pseudo-source docs/modules/INT/lld/EPIC-INT-02/pseudo-code/libs/integrations/src/enums/connector-kind.enum.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-INT02-001-BE-03
 * @story US-INT02-001
 * @contract none
 * @slice 1  @action -  @kind service
 */

/**
 * Class RTM: ST-INT02-001-BE-03 | US-INT02-001 | none | criteria none of its own (platform controls apply)
 * @class ConnectorKind
 * In plain words: The four connector kinds.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ConnectorKind {
  // TODO: Named in the LLD: enum: text message, speech and answer, whatsapp, loyalty
  // TODO: Declare text_message, speech_answer, whatsapp and loyalty as the stored words; the
  //       language-model connector is part of speech_answer (P-12).
  // TODO: Add isLaterPhase(kind): true for whatsapp and loyalty.
}
