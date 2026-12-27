/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/services/lesson-media-address.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-003-BE-07
 * @story US-CUS03-003
 * @contract none
 * @slice 3  @action new  @kind service
 */
import { BaseException } from '@libs/common';
import type { ChecksumGuard, FileStore } from '@libs/infrastructure';
import { FileChecksumException } from '../errors/file-checksum.exception.js';
import { isSignedAddress } from '../ports/media-address.port.js';
import type { MediaAddressPort, SignedAddress } from '../ports/media-address.port.js';

/**
 * Class RTM: ST-CUS03-003-BE-07 | US-CUS03-003 | none | criteria none of its own (platform controls apply)
 * @class LessonMediaAddressResolver
 * @owasp A08 AC-SEC-CUS-06-07
 * Control (A08): A used-up address is not served; a changed file is refused [Reuse ChecksumGuard, FileStore (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: for each picture or clip of a lesson it asks MediaAddressPort for a signed address with a short life, after FileStore has read the file of the tenant (FileStore checks the checksum it stored) and ChecksumGuard has compared it with the checksum published with the lesson. A changed file raises FileChecksumException and gets no address; a file that is not stored or has no address gives null (not available); an address that has passed its time limit is not served by the file service.
 * @dependencies MediaAddressPort.signedAddress (ST-CUS03-003-BE-11); ChecksumGuard.verify (LLD-EPIC-PLT-01, ST-PLT01-004-BE-05); FileStore.get (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); FileChecksumException (ST-CUS03-003-BE-14)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface MediaResolverDeps {
  readonly addresses: MediaAddressPort;
  readonly files: Pick<FileStore, 'get'>;
  readonly checksums: Pick<ChecksumGuard, 'verify'>;
  /** The life of an address in seconds; a short life (300 when not given). */
  readonly ttlSeconds?: number;
}

/** One file of a lesson with the checksum published with it. */
export interface MediaRequest {
  readonly fileId: string;
  readonly checksum: string;
}

export interface MediaResolveInput {
  readonly tenantId: string;
  readonly files: readonly MediaRequest[];
}

const FILE_REFUSED = 'FILE_REFUSED';
const isRefusal = (e: unknown, status: number): boolean => e instanceof BaseException && e.code === FILE_REFUSED && e.status === status;

export class LessonMediaAddressResolver {
  constructor(private readonly deps: MediaResolverDeps) {}

  /** The signed address of each file by file id, or null for a file that is not available. A changed file stops the whole call with FileChecksumException. */
  async resolve(input: MediaResolveInput): Promise<Map<string, SignedAddress | null>> {
    if (typeof input?.tenantId !== 'string' || input.tenantId.trim() === '') throw new Error('LessonMediaAddressResolver: the tenant is missing');
    const out = new Map<string, SignedAddress | null>();
    for (const file of input.files) {
      if (typeof file?.fileId !== 'string' || file.fileId.trim() === '' || typeof file.checksum !== 'string') throw new Error('LessonMediaAddressResolver: a file needs a file id and a checksum');
      if (!out.has(file.fileId)) out.set(file.fileId, await this.one(input.tenantId, file));
    }
    return out;
  }

  private async one(tenantId: string, file: MediaRequest): Promise<SignedAddress | null> {
    let bytes: Uint8Array;
    try {
      bytes = (await this.deps.files.get({ tenantId }, file.fileId)).bytes;
    } catch (e) {
      if (isRefusal(e, 404)) return null;
      if (isRefusal(e, 409)) throw new FileChecksumException(e);
      throw e;
    }
    try {
      this.deps.checksums.verify(bytes, file.checksum);
    } catch (e) {
      if (e instanceof BaseException && e.code === FILE_REFUSED) throw new FileChecksumException(e);
      throw e;
    }
    const signed = await this.deps.addresses.signedAddress({ tenantId, fileId: file.fileId, ttlSeconds: this.deps.ttlSeconds ?? 300 });
    if (signed === undefined) return null;
    if (!isSignedAddress(signed)) throw new Error('LessonMediaAddressResolver: the file service answered something else than the contract says');
    return signed;
  }
}
