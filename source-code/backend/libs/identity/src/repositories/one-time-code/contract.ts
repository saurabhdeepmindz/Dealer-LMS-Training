/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/repositories/one-time-code/contract.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-004-BE-09
 * @story US-CUS01-004
 * @contract API-AUTH-02
 * @slice 4  @action new  @kind repository
 */
import type { OneTimeCode, OneTimeCodeRow } from '../../models/one-time-code.model.js';

/** What addTry gives back: the tries made now and whether the code was locked by this try. */
export interface TryResult {
  readonly tries: number;
  readonly locked: boolean;
}

/**
 * OneTimeCodeRepository: insert, supersedeOlder, latestFor, addTry, markUsedIfOpen, markUnsent. Keeps the codes made for registrations.
 * In plain words: stores a code record (only the keyed hash), closes the older issued code of a registration, finds the newest
 * one, counts a wrong try (and locks the code when the limit is reached) with one conditional update, marks a code used only if it
 * is still open (so one caller wins), and marks a code unsent when the text message failed. The tenant filter is always on, so
 * the rows of another tenant never appear; no query text is built from input.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-004 | workflow none | frd FR-009.2 | contract API-AUTH-02 | subtask ST-CUS01-004-BE-09
 * @story    US-CUS01-004
 * @subtask  ST-CUS01-004-BE-09
 * @contract API-AUTH-02
 * @dependencies TenantContext (ST-PLT01-001-BE-09); BaseModel.forTenant (ST-PLT01-001-BE-10); OneTimeCode (ST-CUS01-004-BE-08)
 */
export abstract class OneTimeCodeRepository {
  /** Stores the record in the tenant and gives the stored row. A second issued code for the same registration is refused with an error. */
  abstract insert(tenantId: string, row: OneTimeCodeRow): Promise<OneTimeCode>;

  /** Marks the issued code of a registration as superseded. Gives how many rows changed (0 or 1). */
  abstract supersedeOlder(tenantId: string, registrationId: string): Promise<number>;

  /** The newest code of a registration (by issued_at), whatever its status, or undefined. */
  abstract latestFor(tenantId: string, registrationId: string): Promise<OneTimeCode | undefined>;

  /**
   * Counts one wrong try on a code that is still issued, in one conditional update; when the tries reach `maxTries` the code is
   * locked until `lockedUntil`. Gives the tries made and whether this try locked it, or undefined when the code is no longer issued.
   */
  abstract addTry(tenantId: string, id: string, maxTries: number, lockedUntil: string): Promise<TryResult | undefined>;

  /** Marks a code used only if it is issued, not expired and not locked at `at`. Gives how many rows changed (0 or 1): one caller wins. */
  abstract markUsedIfOpen(tenantId: string, id: string, at: string): Promise<number>;

  /** Marks an issued code unsent (the text message could not be sent). Gives how many rows changed (0 or 1). */
  abstract markUnsent(tenantId: string, id: string): Promise<number>;
}
