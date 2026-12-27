/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/transformer/certificate/share.transformer.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-004-BE-02
 * @story US-CUS07-004
 * @contract none
 * @slice 4  @action new  @kind transformer
 */
import { ResponseMapper } from '@libs/core';
import type { ShareData } from '@libs/certificates';

export interface ShareResponse {
  readonly data: { readonly text: string; readonly pictureAddress?: string; readonly checkLink: string };
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * Class RTM: ST-CUS07-004-BE-02 | US-CUS07-004 | none | criteria none of its own (platform controls apply)
 * @class ShareTransformer
 * In plain words: Shapes the answer of the share call (API-CRT-03): text, pictureAddress (when ready) and checkLink, rebuilt field by field through ResponseMapper.map. No mobile
 * number, dealer, full name or session value is in any field (AC-SEC-CUS-18-02); a doubtful result is refused.
 * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ShareTransformer {
  constructor(private readonly mapper: Pick<ResponseMapper, 'map'> = new ResponseMapper()) {}

  /**
   * @story US-CUS07-004  @contract none  @subtask ST-CUS07-004-BE-02
   * In plain words: returns the share text, picture address and check link
   * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toView(share: ShareData): ShareResponse {
    if (typeof share !== 'object' || share === null || !text(share.text) || !text(share.checkLink)) throw new Error('ShareTransformer: the result is missing a field');
    if (share.pictureAddress !== undefined && !text(share.pictureAddress)) throw new Error('ShareTransformer: the picture address is not valid');
    const clean: Record<string, unknown> = { text: share.text, checkLink: share.checkLink };
    if (share.pictureAddress !== undefined) clean.pictureAddress = share.pictureAddress;
    return { data: this.mapper.map(clean, ['text', 'pictureAddress', 'checkLink']) as unknown as ShareResponse['data'] };
  }
}
