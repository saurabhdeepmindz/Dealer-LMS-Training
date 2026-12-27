/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/check-link.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-002-BE-06
 * @story US-CUS07-002
 * @contract none
 * @slice 2  @action new  @kind service
 */
/** What the link is made from: the tenant's public address, the serial, and (only if the owner decides so, open point P-2) the signed code. */
export interface CheckLinkInput {
  readonly publicAddress: string;
  readonly serial: string;
  readonly signedCode?: string;
}

const SERIAL = /^[A-Z]{2,5}-[0-9]{4}-[0-9]{4,9}$/;
const CODE = /^[A-Za-z0-9._~ &-]{1,512}$/;

/**
 * Class RTM: ST-CUS07-002-BE-06 | US-CUS07-002 | none | criteria none of its own (platform controls apply)
 * @class CheckLinkService
 * In plain words: Makes the public check link used by the card, the PDF and the share: the tenant's public address plus the check page and the serial. The same input gives
 * the same link. The serial is checked against a fixed pattern and encoded, the address must be a plain https address (no sign-in part, no query, no fragment), and the
 * signed code is added only when it is given.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CheckLinkService {
  /**
   * @story US-CUS07-002  @contract none  @subtask ST-CUS07-002-BE-06
   * In plain words: builds the link for one serial
   * @dependencies none
   */
  build(input: CheckLinkInput): string {
    if (typeof input?.serial !== 'string' || !SERIAL.test(input.serial)) throw new Error('CheckLinkService.build: the serial is not well formed');
    const base = this.base(input.publicAddress);
    let link = `${base}/check?serial=${encodeURIComponent(input.serial)}`;
    if (input.signedCode !== undefined) {
      if (typeof input.signedCode !== 'string' || !CODE.test(input.signedCode)) throw new Error('CheckLinkService.build: the signed code is not well formed');
      link += `&code=${encodeURIComponent(input.signedCode)}`;
    }
    return link;
  }

  private base(address: unknown): string {
    let url: URL;
    try {
      url = new URL(String(address));
    } catch {
      throw new Error('CheckLinkService.build: the address is not a web address');
    }
    if (url.protocol !== 'https:' || url.username !== '' || url.password !== '' || url.search !== '' || url.hash !== '') throw new Error('CheckLinkService.build: the address must be a plain https address');
    return `${url.origin}${url.pathname.replace(/\/+$/, '')}`;
  }
}
