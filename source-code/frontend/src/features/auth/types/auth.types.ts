/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/types/auth.types.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-007-FE-07
 * @story US-CUS01-007
 * @contract none
 * @slice 7  @action new  @kind lib
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

/**
 * Class RTM: ST-CUS01-007-FE-07 | US-CUS01-007 | none | criteria none of its own (platform controls apply)
 * @class AuthTypes
 * In plain words: A small shared helper of the front end.
 * @dependencies none beyond the platform base
 */
export type Language = 'en' | 'hi';

export const ENTRY_STATES = ['ACTIVE', 'DEALER_INACTIVE'] as const;
export type EntryState = (typeof ENTRY_STATES)[number];

export const CODE_ERROR_CODES = ['CODE_WRONG', 'CODE_EXPIRED', 'CODE_LOCKED', 'CODE_RATE_LIMITED'] as const;
export type CodeErrorCode = (typeof CODE_ERROR_CODES)[number];

/** The look of the tenant that the entry answer carries (API-AUTH-09). */
export interface TenantLook {
  readonly programmeName: string;
  readonly logo: string;
  readonly assistantName: string;
  readonly assistantLabel: string;
  readonly languages: readonly Language[];
}

/** The answer of API-AUTH-09 as the screens use it. */
export interface EntryAnswer {
  readonly state: EntryState;
  readonly language: Language;
  readonly tenant: TenantLook;
  readonly dealerName: string;
  /** True when the entry answer says the device is a kiosk. */
  readonly kiosk?: boolean;
}

/** The answer of API-AUTH-01. */
export interface RegisterAnswer {
  readonly registrationId: string;
  readonly alreadyRegistered: boolean;
}

/** The answer of API-AUTH-02. */
export interface CodeRequestAnswer {
  readonly resendAfterSeconds: number;
  readonly maskedMobile: string;
}

/** The answer of API-AUTH-03 (the tokens are in http-only cookies and never in the body). */
export interface SignedInAnswer {
  readonly customerId: string;
  readonly name: string;
  readonly language: Language;
  readonly idleSeconds: number;
  readonly noticeSeconds?: number;
  readonly returning?: boolean;
}

/** The three consent choices; the learning record is always true. */
export interface ConsentValues {
  readonly learningRecord: true;
  readonly messages: boolean;
  readonly improveLessons: boolean;
}

/** The answer of API-AUTH-08. */
export interface ConsentNotice {
  readonly noticeVersion: string;
  readonly language: string;
  readonly summary: string;
  readonly choices: ReadonlyArray<{ readonly key: string; readonly required: boolean; readonly label: string; readonly text: string }>;
  readonly neverKept: string;
  readonly fullText: string;
}

export function isLanguage(value: unknown): value is Language {
  return value === 'en' || value === 'hi';
}

export function isEntryState(value: unknown): value is EntryState {
  return typeof value === 'string' && (ENTRY_STATES as readonly string[]).includes(value);
}

export function isCodeErrorCode(value: unknown): value is CodeErrorCode {
  return typeof value === 'string' && (CODE_ERROR_CODES as readonly string[]).includes(value);
}
