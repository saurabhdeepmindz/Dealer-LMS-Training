/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/transformer/certificate/pdf-address.transformer.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-003-BE-03
 * @story US-CUS07-003
 * @contract none
 * @slice 3  @action new  @kind transformer
 */
import { ResponseMapper } from '@libs/core';
import type { DownloadAnswer } from '@libs/certificates';

export interface PdfAddressResponse {
  readonly data: { readonly state: 'ready' | 'preparing'; readonly address?: string; readonly expiresAt?: string };
}

const FIELDS = ['state', 'address', 'expiresAt'] as const;
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * Class RTM: ST-CUS07-003-BE-03 | US-CUS07-003 | none | criteria none of its own (platform controls apply)
 * @class PdfAddressTransformer
 * In plain words: Shapes the answer of the PDF address call (API-CRT-02): the state (ready or preparing), the address and the end time (5 minutes after the call, P-10).
 * It rebuilds the fields one by one through ResponseMapper.map and never adds the storage path, the checksum or another customer's data; a doubtful result is refused.
 * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PdfAddressTransformer {
  constructor(private readonly mapper: Pick<ResponseMapper, 'map'> = new ResponseMapper()) {}

  /**
   * @story US-CUS07-003  @contract none  @subtask ST-CUS07-003-BE-03
   * In plain words: returns the address or the preparing state
   * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toView(answer: DownloadAnswer): PdfAddressResponse {
    if (typeof answer !== 'object' || answer === null) throw new Error('PdfAddressTransformer: the result is missing');
    if (answer.state === 'preparing') return { data: { state: 'preparing' } };
    if (answer.state !== 'ready' || !text(answer.address) || !text(answer.expiresAt) || Number.isNaN(Date.parse(answer.expiresAt))) {
      throw new Error('PdfAddressTransformer: the result is missing a field or holds an invalid one');
    }
    const clean = { state: 'ready', address: answer.address, expiresAt: answer.expiresAt };
    return { data: this.mapper.map(clean, FIELDS) as unknown as PdfAddressResponse['data'] };
  }
}
