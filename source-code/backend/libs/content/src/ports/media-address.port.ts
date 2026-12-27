/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/ports/media-address.port.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-003-BE-11
 * @story US-CUS03-003
 * @contract none
 * @slice 3  @action new  @kind port
 */
/**
 * Class RTM: ST-CUS03-003-BE-11 | US-CUS03-003 | none | criteria none of its own (platform controls apply)
 * @class MediaAddressPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented over FileAddressService of EPIC-CNT-01; EPIC-CUS-04 uses it for the answer video address; tests use FakeMediaAddress. It gives a signed address with a short life for one file of the tenant, or nothing when the file is not available; `isSignedAddress` checks what comes back.
 * @dependencies FakeMediaAddress (ST-CUS03-003-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface SignedAddressInput {
  /** The tenant of the verified session: a file of another tenant is never given an address. */
  readonly tenantId: string;
  readonly fileId: string;
  /** How long the address lives, in seconds (a short life). */
  readonly ttlSeconds: number;
}

/** A signed address and the time after which the file service no longer serves it. */
export interface SignedAddress {
  readonly address: string;
  /** An ISO date and time. */
  readonly expiresAt: string;
}

const ADDRESS = /^(\/[^\s@]*|https:\/\/[^\s@/]+(\/[^\s@]*)?)$/;

/** True when the value is an address (a path, or an https address without a user name or password) and its time limit, and nothing more. */
export const isSignedAddress = (v: unknown): v is SignedAddress => {
  if (typeof v !== 'object' || v === null || Array.isArray(v)) return false;
  const a = v as SignedAddress;
  if (!Object.keys(a).every((k) => k === 'address' || k === 'expiresAt')) return false;
  return typeof a.address === 'string' && !a.address.startsWith('//') && ADDRESS.test(a.address) && typeof a.expiresAt === 'string' && !Number.isNaN(Date.parse(a.expiresAt));
};

export interface MediaAddressPort {
  /** The signed address of a file of the tenant, or undefined when the file is not available (missing, or a file of another tenant). */
  signedAddress(input: SignedAddressInput): Promise<SignedAddress | undefined>;
}
