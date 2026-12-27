/**
 * @file    contract.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/repositories/second-step-secret/contract.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-009-BE-10
 * @story   US-PLT01-009
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SecondStepSecretRepository: find. Staff sign-in strength: lock-out, passwords, reset link, second step. In plain words: Used by SecondStepCheck.
 */

/** The second-step enrolment of one account. It holds a reference to the secret (opened through the key service), never the secret. */
export interface SecondStepSecret {
  readonly tenantId: string;
  readonly accountId: string;
  readonly secretRef: string;
  readonly enrolledAt: string;
}

/**
 * SecondStepSecretRepository: find. Staff sign-in strength: lock-out, passwords, reset link, second step.
 * In plain words: Used by SecondStepCheck.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-009 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-009-BE-10
 * @story    US-PLT01-009
 * @subtask  ST-PLT01-009-BE-10
 * @contract none
 * @ac       AC-US-PLT01-009-05
 * @dependencies none (framework only)
 */
export abstract class SecondStepSecretRepository {
  /** The enrolment of the account in the tenant; undefined when the account has not set up a second step. */
  abstract find(tenantId: string, accountId: string): Promise<SecondStepSecret | undefined>;
}
