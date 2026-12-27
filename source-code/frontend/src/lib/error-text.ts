/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/lib/error-text.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-010-FE-03
 * @story US-CUS02-010
 * @contract none
 * @slice 10  @action new  @kind lib
 * @hf HF-CUS-23-error-offline-empty-and-slow-network-sta.html  (states: main, each-card-is-a-state-of-a-real-screen)
 */
import { makeText, type TFunction } from '@/lib/use-text';

/** Only the code (and the status) of the standard failure body is read. */
function readCode(failure: unknown): { code: string; status: number } | null {
  if (!failure || typeof failure !== 'object') return null;
  const f = failure as { code?: unknown; status?: unknown; error?: unknown };
  const body = (typeof f.code === 'string' ? f : f.error && typeof f.error === 'object' ? f.error : null) as { code?: unknown } | null;
  if (!body || typeof body.code !== 'string') return null;
  return { code: body.code, status: typeof f.status === 'number' ? f.status : -1 };
}

/** The text key for a code and a status; the choice never looks at any message. */
function keyFor(code: string, status: number): string {
  if (code === 'NETWORK_ERROR') return 'error.network';
  if (status === 429 || /RATE_LIMIT|TOO_MANY/.test(code)) return 'error.rateLimited';
  if (status === 401 || /UNAUTHENTICATED|SESSION/.test(code)) return 'error.session';
  if (status === 403 || code === 'FORBIDDEN') return 'error.forbidden';
  if (status === 404 || /NOT_FOUND/.test(code)) return 'error.notFound';
  if (status === 400 || status === 422 || /VALIDATION/.test(code)) return 'error.validation';
  if (status >= 500 || code === 'INTERNAL_ERROR') return 'error.server';
  return 'error.unknown';
}

/**
 * Class RTM: ST-CUS02-010-FE-03 | US-CUS02-010 | none | criteria AC-SEC-CUS-23-01, AC-SEC-CUS-23-02
 * @class ErrorText
 * @owasp A05 AC-SEC-CUS-23-01
 * @owasp A07 AC-SEC-CUS-23-02
 * Control (A05): A failure card holds no stack, query, path or library name; the server body is the standard failure body [Reuse StandardErrorFilter.catch (LLD-EPIC-PLT-01)]
 * Control (A07): The wording for a text message that could not be sent is the same for a registered and an unregistered number [Reuse NeutralAnswerPolicy.respond (LLD-EPIC-PLT-01)]
 * In plain words: Turns a standard error body or a code failure into the customer text; the only place a failure becomes text.
 * @dependencies StandardErrorFilter.catch (LLD-EPIC-PLT-01, ST-PLT01-011-BE-06); NeutralAnswerPolicy.respond (LLD-EPIC-PLT-01, ST-PLT01-009-BE-11)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ErrorText {
  constructor(private readonly t: TFunction = makeText()) {}

  /** Read only the code of the standard failure and return a fixed text; the message the server sent is never used. */
  forResponse(failure: unknown): string {
    const read = readCode(failure);
    return this.t(read ? keyFor(read.code, read.status) : 'error.unknown');
  }

  /** The wording for a text message that could not be sent: one text, whatever the failure and whatever the number. */
  forCodeFailure(_failure?: unknown): string {
    return this.t('error.codeFailed');
  }
}
