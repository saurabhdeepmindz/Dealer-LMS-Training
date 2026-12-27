/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/models/certificate.model.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS07-001-BE-04
 * @story US-CUS07-001
 * @contract none
 * @slice 1  @action new  @kind model
 */

/**
 * Class RTM: ST-CUS07-001-BE-04 | US-CUS07-001 | none | criteria AC-SEC-CUS-07-X-06
 * @class CertificateModel
 * In plain words: The record shape of one table; every read goes through the tenant filter.
 * @dependencies BaseModel (LLD-EPIC-PLT-01, ST-PLT01-001-BE-10)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateModel {
  // TODO: LLD says: (model, extends BaseModel)
  // TODO: Describe the record of this class; extend BaseModel so that every read goes through
  //       forTenant.
}
