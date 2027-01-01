/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/schemas/codeSchema.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-010-FE-08
 * @story US-CUS01-010
 * @contract API-AUTH-03
 * @slice 10  @action new  @kind schema
 * @hf HF-CUS-04-enter-the-code.html  (states: main, code-expired, too-many-wrong-codes)
 */

// @fix DEF-CUS-038
import '@/lib/validation-setup';
import { z } from 'zod';

export type CodeResult = { readonly ok: true; readonly code: string } | { readonly ok: false; readonly field: 'code'; readonly key: string };

/** The ASCII digits of a typed or pasted text, at most six (what the boxes can hold). */
export function onlyDigits(value: unknown): string {
  return typeof value === 'string' ? value.replace(/[^0-9]/g, '').slice(0, 6) : '';
}

/** Only ASCII digits are kept; exactly six are a code. */
const CODE = z.string().transform((v) => v.replace(/[^0-9]/g, '')).pipe(z.string().regex(/^[0-9]{6}$/));

/**
 * Class RTM: ST-CUS01-010-FE-08 | US-CUS01-010 | API-AUTH-03 | criteria AC-SEC-CUS-04-08
 * @class CodeSchema
 * @owasp A03 AC-SEC-CUS-04-08
 * Control (A03): Anything but digits is dropped and only six digits are sent [New (front end schema)]
 * In plain words: Checks the code in the browser.
 * @dependencies zod
 */
export class CodeSchema {
  /** CodeSchema.parse: every character that is not a digit is dropped; exactly six digits are accepted and returned as text. */
  parse(value: unknown): CodeResult {
    const checked = CODE.safeParse(value);
    return checked.success ? { ok: true, code: checked.data } : { ok: false, field: 'code', key: 'auth.code.wrong' };
  }
}
