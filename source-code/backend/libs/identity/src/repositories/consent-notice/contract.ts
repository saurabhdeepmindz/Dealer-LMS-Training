/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/repositories/consent-notice/contract.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-002-BE-11
 * @story US-CUS01-002
 * @contract API-AUTH-08
 * @slice 2  @action new  @kind repository
 */
import type { ConsentNotice } from '../../models/consent-notice.model.js';

/**
 * ConsentNoticeRepository: findCurrent. Reads the published consent notice of a tenant.
 * In plain words: gives the newest notice of the tenant in the language that is already published, or undefined when there is none.
 * The tenant filter is always on: a notice of another tenant never appears. No query text is built from input.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-002 | workflow none | frd FR-009.2 | contract API-AUTH-08 | subtask ST-CUS01-002-BE-11
 * @story    US-CUS01-002
 * @subtask  ST-CUS01-002-BE-11
 * @contract API-AUTH-08
 * @dependencies BaseModel.forTenant (ST-PLT01-001-BE-10)
 */
export abstract class ConsentNoticeRepository {
  /** The newest notice of the tenant in the language, published at or before `at` (an ISO time); undefined when none. */
  abstract findCurrent(tenantId: string, language: string, at: string): Promise<ConsentNotice | undefined>;
}
