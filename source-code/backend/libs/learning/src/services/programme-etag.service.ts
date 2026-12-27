/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/programme-etag.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-001-BE-06
 * @story US-CUS03-001
 * @contract none
 * @slice 1  @action new  @kind service
 */
import { createHash } from 'node:crypto';

/**
 * Class RTM: ST-CUS03-001-BE-06 | US-CUS03-001 | none | criteria none of its own (platform controls apply)
 * @class ProgrammeEtag
 * In plain words: Makes the strong tag of the programme from the tenant, the published version and the module switches, and compares it with the tag the screen
 * already holds, so that an unchanged programme answers 304 with no body. The tag is a hash: it holds nothing of the tenant and nothing of a customer.
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgrammeEtag {
  /** The strong tag (in quotes) for the tenant, the published version and the module switches that are on (order does not matter). */
  forVersion(tenantId: string, version: number, modules: readonly string[]): string {
    if (typeof tenantId !== 'string' || tenantId.trim() === '') throw new Error('ProgrammeEtag.forVersion: a tenant is needed');
    if (!Number.isInteger(version) || version < 1) throw new Error('ProgrammeEtag.forVersion: the version must be a whole number above zero');
    const text = JSON.stringify([tenantId, version, [...modules].sort()]);
    return `"${createHash('sha256').update(text).digest('hex').slice(0, 32)}"`;
  }

  /** True when the If-None-Match value (one tag or a list, weak marks ignored) holds the current tag; a star never matches. */
  matches(header: string | undefined, current: string): boolean {
    if (typeof header !== 'string' || header.trim() === '') return false;
    return header.split(',').map((t) => t.trim().replace(/^W\//, '')).some((t) => t !== '' && t !== '*' && t === current);
  }
}
