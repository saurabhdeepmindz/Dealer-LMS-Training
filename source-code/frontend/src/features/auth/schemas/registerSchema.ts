/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/schemas/registerSchema.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-008-FE-09
 * @story US-CUS01-008
 * @contract API-AUTH-01
 * @slice 8  @action new  @kind schema
 * @hf HF-CUS-02-registration-name-and-mobile-number.html  (states: main, mobile-number-already-registered, text-message-could-not-be-sent)
 */

import { authTextEn } from '@/resources/en/auth';

export interface RegisterInput {
  readonly name: unknown;
  readonly mobile: unknown;
  readonly agreed: unknown;
}

export interface FieldProblem {
  /** The key of the text of the screen (shown in the chosen language). */
  readonly key: string;
  /** The same text in English. */
  readonly message: string;
}

export type RegisterResult =
  | { readonly ok: true; readonly value: { readonly name: string; readonly mobile: string } }
  | { readonly ok: false; readonly fields: Partial<Record<'name' | 'mobile' | 'agreed', FieldProblem>> };

const NAME = /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u;
const MOBILE = /^(?:\+91)?(\d{10})$/;

const problem = (key: string): FieldProblem => ({ key, message: authTextEn[key] ?? key });

/**
 * Class RTM: ST-CUS01-008-FE-09 | US-CUS01-008 | API-AUTH-01 | criteria none of its own (platform controls apply)
 * @class RegisterSchema
 * In plain words: Checks the registration form in the browser.
 * @dependencies none beyond the platform base
 */
export class RegisterSchema {
  /** RegisterSchema.parse: name 2 to 80 characters, ten digits with an optional +91, box ticked; the clean values, or the field messages. */
  parse(input: RegisterInput): RegisterResult {
    const name = typeof input.name === 'string' ? input.name.trim().replace(/\s+/g, ' ') : '';
    const mobile = typeof input.mobile === 'string' ? input.mobile.replace(/[\s-]/g, '') : '';
    const digits = MOBILE.exec(mobile)?.[1];
    const fields: Partial<Record<'name' | 'mobile' | 'agreed', FieldProblem>> = {};
    const length = Array.from(name).length;
    if (length < 2 || length > 80 || !NAME.test(name)) fields.name = problem('auth.register.nameError');
    if (!digits) fields.mobile = problem('auth.register.mobileError');
    if (input.agreed !== true) fields.agreed = problem('auth.register.agreeError');
    return Object.keys(fields).length === 0 ? { ok: true, value: { name, mobile: `+91${digits}` } } : { ok: false, fields };
  }
}
