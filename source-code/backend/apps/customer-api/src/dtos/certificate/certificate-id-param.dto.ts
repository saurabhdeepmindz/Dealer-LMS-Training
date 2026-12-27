/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/dtos/certificate/certificate-id-param.dto.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-003-BE-02
 * @story US-CUS07-003
 * @contract none
 * @slice 3  @action new  @kind dto
 */
import type { PipeSchemas } from '@libs/core';

/**
 * Class RTM: ST-CUS07-003-BE-02 | US-CUS07-003 | none | criteria none of its own (platform controls apply)
 * @class CertificateIdParamDto
 * In plain words: Checks the path value of the certificate routes (API-CRT-02, 03): one certificateId in the shape of a UUID, and nothing else; every other field is refused
 * by StrictValidationPipe. The id is only a lookup key: the service still checks that the certificate is the signed-in customer's own (not found otherwise).
 * @dependencies StrictValidationPipe (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateIdParamDto {
  certificateId!: string;

  /** The path value: the certificate id, a UUID. */
  static readonly schemas: PipeSchemas = Object.freeze({
    param: Object.freeze({ certificateId: { type: 'string', max: 36, format: 'uuid' } }),
  } as const) as PipeSchemas;

  /** The Idempotency-Key header of the share call (the controller reads it and names it idempotencyKey): 16 to 64 plain characters, and it is needed. */
  static readonly keySchemas: PipeSchemas = Object.freeze({
    param: Object.freeze({ idempotencyKey: { type: 'string', min: 16, max: 64, pattern: /^[A-Za-z0-9_-]+$/ } }),
  } as const) as PipeSchemas;
}
