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

// @fix DEF-CUS-038
import '@/lib/validation-setup';
import { z } from 'zod';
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

const validName = (name: string): boolean => Array.from(name).length >= 2 && Array.from(name).length <= 80 && NAME.test(name);

/** The message of each rule is the key of its text. */
const FORM = z.object({
  name: z.string().catch('').transform((v) => v.trim().replace(/\s+/g, ' ')).refine(validName, 'auth.register.nameError'),
  mobile: z.string().catch('').transform((v) => v.replace(/[\s-]/g, '')).refine((v) => MOBILE.test(v), 'auth.register.mobileError').transform((v) => `+91${MOBILE.exec(v)?.[1]}`),
  agreed: z.literal(true, { error: 'auth.register.agreeError' }),
});

/**
 * Class RTM: ST-CUS01-008-FE-09 | US-CUS01-008 | API-AUTH-01 | criteria none of its own (platform controls apply)
 * @class RegisterSchema
 * In plain words: Checks the registration form in the browser.
 * @dependencies zod
 */
export class RegisterSchema {
  /** RegisterSchema.parse: name 2 to 80 characters, ten digits with an optional +91, box ticked; the clean values, or the field messages. */
  parse(input: RegisterInput): RegisterResult {
    const checked = FORM.safeParse(input);
    if (checked.success) return { ok: true, value: { name: checked.data.name, mobile: checked.data.mobile } };
    const fields: Partial<Record<'name' | 'mobile' | 'agreed', FieldProblem>> = {};
    for (const issue of checked.error.issues) fields[issue.path[0] as 'name' | 'mobile' | 'agreed'] ??= problem(issue.message);
    return { ok: false, fields };
  }
}
