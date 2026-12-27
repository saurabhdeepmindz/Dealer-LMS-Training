/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/background-worker/src/messages/certificate-render.message.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-011-BE-02
 * @story US-CUS07-011
 * @contract none
 * @slice 11  @action new  @kind service
 */
import type { PlainDataReader, Schema } from '@libs/core';

/** The body of a render message: one certificate id. The tenant is the one of the outbox entry, never a field of the body. */
export interface CertificateRenderBody {
  readonly certificateId: string;
}

/**
 * Class RTM: ST-CUS07-011-BE-02 | US-CUS07-011 | none | criteria none of its own (platform controls apply)
 * @class CertificateRenderMessage
 * In plain words: Does one job of the story: background job makes the certificate PDF and the share image once. This is the shape of its message: the effect name
 * `certificate.render` and a body with one certificate id. `parse` reads the body as plain data against the fixed schema (PlainDataReader), so any other field, a type name
 * or a wrong type is refused.
 * @dependencies PlainDataReader.parse (LLD-EPIC-PLT-01, ST-PLT01-002-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateRenderMessage {
  static readonly EFFECT = 'certificate.render';

  static readonly schema: Schema = Object.freeze({
    certificateId: { type: 'string', min: 1, max: 64, pattern: /^[A-Za-z0-9_-]+$/ },
  }) as Schema;

  /** Reads the body (text, or an object the outbox already parsed) and gives the certificate id; refuses anything else. */
  static parse(body: unknown, reader: Pick<PlainDataReader, 'parse'>): CertificateRenderBody {
    const input = typeof body === 'string' ? body : body !== null && typeof body === 'object' ? JSON.stringify(body) : body;
    const out = reader.parse(input, 'json', CertificateRenderMessage.schema) as CertificateRenderBody;
    if (typeof out?.certificateId !== 'string') throw new Error('CertificateRenderMessage: the body has no certificate id');
    return { certificateId: out.certificateId };
  }
}
