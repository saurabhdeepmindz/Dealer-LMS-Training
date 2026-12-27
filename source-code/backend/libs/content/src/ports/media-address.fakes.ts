/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/ports/media-address.fakes.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-003-BE-12
 * @story US-CUS03-003
 * @contract none
 * @slice 3  @action new  @kind fake
 */
import type { MediaAddressPort, SignedAddress, SignedAddressInput } from './media-address.port.js';

/**
 * Class RTM: ST-CUS03-003-BE-12 | US-CUS03-003 | none | criteria none of its own (platform controls apply)
 * @class FakeMediaAddress
 * In plain words: A stand-in for MediaAddressPort, used by tests until the owner epic gives the real class. It holds the files a test made available for each tenant, gives a different short-lived address for each call, gives nothing for a file that is not available or belongs to another tenant, and `redeem` shows what the file service does: it serves an address until its time limit and not after it. `failNext` makes the next call fail once.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class FakeMediaAddress implements MediaAddressPort {
  private readonly files = new Map<string, Set<string>>();
  private readonly issued = new Map<string, { readonly tenantId: string; readonly fileId: string; readonly expiresAt: number }>();
  private failure: Error | undefined;
  private count = 0;

  constructor(private readonly options: { readonly now?: () => number } = {}) {}

  /** Makes files available for one tenant (what was held for that tenant is replaced). */
  seed(tenantId: string, fileIds: readonly string[]): void {
    if (typeof tenantId !== 'string' || tenantId.trim() === '') throw new Error('FakeMediaAddress.seed: the tenant is missing');
    this.files.set(tenantId, new Set(fileIds));
  }

  /** The next call fails once with this error. */
  failNext(error: Error): void {
    this.failure = error;
  }

  async signedAddress(input: SignedAddressInput): Promise<SignedAddress | undefined> {
    if (this.failure) {
      const error = this.failure;
      this.failure = undefined;
      throw error;
    }
    const life = input.ttlSeconds;
    if (typeof life !== 'number' || !Number.isInteger(life) || life < 1 || life > 3600) throw new Error('FakeMediaAddress: the life of an address is a whole number of seconds from 1 to 3600');
    if (!this.files.get(input.tenantId)?.has(input.fileId)) return undefined;
    const expiresAt = this.clock() + life * 1000;
    this.count += 1;
    const address = `/signed-files/a${this.count}`;
    this.issued.set(address, { tenantId: input.tenantId, fileId: input.fileId, expiresAt });
    return { address, expiresAt: new Date(expiresAt).toISOString() };
  }

  /** What the file service does with an address: the file id when it was given to this tenant and its time limit has not passed, otherwise nothing. */
  redeem(tenantId: string, address: string): string | undefined {
    const given = this.issued.get(address);
    if (given === undefined || given.tenantId !== tenantId || this.clock() >= given.expiresAt) return undefined;
    return given.fileId;
  }

  private clock(): number {
    return (this.options.now ?? Date.now)();
  }
}
