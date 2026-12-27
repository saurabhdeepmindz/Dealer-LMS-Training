/**
 * @file    document-signer.service.ts
 * @module  Certificates
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/certificates/src/services/document-signer.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-004-BE-07
 * @story   US-PLT01-004
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * DocumentSigner: sign, verify. Files: checked by content, kept safe, changes detected. In plain words: The certificate epic calls sign when issuing and verify on the public check.
 */

import { createHash } from 'node:crypto';
import type { HmacSigner } from '@libs/common';

/** What a signed document carries (kept next to the document, never inside it). */
export interface SignedDocument {
  readonly documentDigest: string;
  readonly tenantId: string;
  readonly documentId: string;
  readonly signerId: string;
  readonly signedAt: string;
  readonly keyName: string;
  readonly signature: string;
}

export interface SigningFacts {
  readonly tenantId: string;
  readonly documentId: string;
  readonly signerId: string;
}

const WORD = /^[A-Za-z0-9_-]{1,64}$/;
const DIGEST = /^[0-9a-f]{64}$/;
const KEY_NAME = 'doc-sign';

/**
 * DocumentSigner: sign, verify. Files: checked by content, kept safe, changes detected.
 * In plain words: The certificate epic calls sign when issuing and verify on the public check.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-004 | workflow none | frd FR-009.1 | contract none | subtask ST-PLT01-004-BE-07
 * @story    US-PLT01-004
 * @subtask  ST-PLT01-004-BE-07
 * @contract none
 * @ac       AC-US-PLT01-004-03
 * @dependencies none (framework only)
 */
export class DocumentSigner {
  constructor(
    private readonly hmac: HmacSigner,
    private readonly clock: () => Date = () => new Date(),
    private readonly keyName: string = KEY_NAME,
  ) {}

  /**
   * DocumentSigner.sign: signs the fingerprint of the document together with who, which document, which tenant and when.
   * In plain words: returns the signature record to keep with the document; the document itself is not copied into it.
   *
   * @story    US-PLT01-004
   * @subtask  ST-PLT01-004-BE-07
   * @contract none
   * @ac       AC-US-PLT01-004-03
   */
  async sign(bytes: Uint8Array, facts: SigningFacts): Promise<SignedDocument> {
    if (!(bytes instanceof Uint8Array) || bytes.length === 0) throw new Error('DocumentSigner: the document bytes are missing');
    if (![facts?.tenantId, facts?.documentId, facts?.signerId].every((v) => typeof v === 'string' && WORD.test(v))) {
      throw new Error('DocumentSigner: the facts to sign are not plain words');
    }
    const record = {
      documentDigest: createHash('sha256').update(bytes).digest('hex'),
      tenantId: facts.tenantId,
      documentId: facts.documentId,
      signerId: facts.signerId,
      signedAt: this.clock().toISOString(),
      keyName: this.keyName,
    };
    return { ...record, signature: await this.hmac.sign(DocumentSigner.canonical(record), this.keyName) };
  }

  /**
   * DocumentSigner.verify: Signed document changed after signing fails the check
   * In plain words: true only when the document still has the fingerprint that was signed and the signature fits every signed fact;
   * a changed document, a changed fact or signature, anything that is not a signed document, or a key that cannot be read gives
   * false (never an exception, never a pass).
   *
   * @story    US-PLT01-004
   * @subtask  ST-PLT01-004-BE-07
   * @contract none
   * @ac       AC-US-PLT01-004-03
   */
  async verify(bytes: Uint8Array, signed: SignedDocument): Promise<boolean> {
    if (!(bytes instanceof Uint8Array) || !DocumentSigner.isSigned(signed)) return false;
    if (createHash('sha256').update(bytes).digest('hex') !== signed.documentDigest) return false;
    const { signature, ...record } = signed;
    return this.hmac.verify(DocumentSigner.canonical(record), signature, signed.keyName);
  }

  private static isSigned(v: unknown): v is SignedDocument {
    const s = v as Partial<Record<keyof SignedDocument, unknown>> | null;
    if (typeof s !== 'object' || s === null) return false;
    const words = [s.tenantId, s.documentId, s.signerId].every((x) => typeof x === 'string' && WORD.test(x));
    return words && typeof s.documentDigest === 'string' && DIGEST.test(s.documentDigest) && typeof s.signedAt === 'string' && typeof s.keyName === 'string' && typeof s.signature === 'string';
  }

  /** The signed text: every fact in a fixed order as JSON, so no value can run into the next. */
  private static canonical(r: Omit<SignedDocument, 'signature'>): string {
    return JSON.stringify([1, r.documentDigest, r.tenantId, r.documentId, r.signerId, r.signedAt, r.keyName]);
  }
}
