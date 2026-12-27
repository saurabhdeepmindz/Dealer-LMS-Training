/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/ResendLink/ResendLink.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-010-FE-04
 * @story US-CUS01-010
 * @contract API-AUTH-02
 * @slice 10  @action new  @kind component
 * @hf HF-CUS-04-enter-the-code.html  (states: main, code-expired, too-many-wrong-codes)
 */

'use client';

import { useRef, useState, type ReactElement } from 'react';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';
import { useCountdown, type Scheduler } from '@/features/auth/hooks/useCountdown';
import { CodeSendAction, type CodeSendOutcome } from '@/features/auth/hooks/useRequestCode';

export interface ResendDeps {
  readonly remaining: number;
  readonly action: Pick<CodeSendAction, 'send'>;
  readonly registrationId: string;
  readonly restart: (seconds: number) => void;
  readonly setWait: (minutes: number) => void;
  readonly onOutcome?: (outcome: CodeSendOutcome) => void;
}

/** Resend is tapped: nothing before zero; then one call; the count restarts, or the wait message shows at the hourly limit. */
export async function resendNow(d: ResendDeps): Promise<CodeSendOutcome | { readonly kind: 'blocked' }> {
  if (d.remaining > 0) return { kind: 'blocked' };
  const outcome = await d.action.send(d.registrationId);
  d.setWait(outcome.kind === 'wait' ? Math.max(1, Math.ceil(outcome.retryAfterSeconds / 60)) : 0);
  if (outcome.kind === 'sent') d.restart(outcome.resendAfterSeconds);
  d.onOutcome?.(outcome);
  return outcome;
}

export interface ResendLinkProps {
  readonly registrationId: string;
  /** Seconds before the first resend (resendAfterSeconds of API-AUTH-02). */
  readonly seconds: number;
  /** Minutes to wait at the hourly limit (the screen may know it already). */
  readonly waitMinutes?: number;
  readonly onOutcome?: (outcome: CodeSendOutcome) => void;
  readonly action?: Pick<CodeSendAction, 'send'>;
  readonly scheduler?: Scheduler;
  readonly store?: LanguageStore;
}

/**
 * Class RTM: ST-CUS01-010-FE-04 | US-CUS01-010 | API-AUTH-02 | criteria none of its own (platform controls apply)
 * @class ResendLink
 * In plain words: Draws cx-link (Resend with countdown) of the screen (CUS-04 Code expired; CUS-04 Enter the code (main); CUS-04 Too many wrong codes). All text comes from UseText.
 * @dependencies useCountdown.tick (ST-CUS01-010-FE-06); useRequestCode.send (ST-CUS01-008-FE-06)
 */
export function ResendLink({ registrationId, seconds, waitMinutes = 0, onOutcome, action, scheduler, store = languageStore }: ResendLinkProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  const safeSeconds = Number.isFinite(Number(seconds)) && typeof seconds === 'number' ? Math.max(0, Math.floor(seconds)) : 0;
  const { remaining, restart } = useCountdown(safeSeconds, scheduler);
  const [wait, setWait] = useState(waitMinutes);
  const send = useRef(action ?? new CodeSendAction());
  const counting = remaining > 0;
  return (
    <div className="cx-center" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <button
        type="button"
        className="cx-link"
        id="resend"
        disabled={counting}
        aria-disabled={counting ? true : undefined}
        onClick={() => void resendNow({ remaining, action: send.current, registrationId, restart, setWait, onOutcome })}
      >
        {counting ? t('auth.code.resendIn', { seconds: String(remaining) }) : t('auth.code.resend')}
      </button>
      <span className="cx-note">{t('auth.code.resendNote')}</span>
      {wait > 0 ? (
        <div className="cx-err" role="alert" style={{ textAlign: 'center', fontSize: 14 }}>
          {t('auth.code.rateLimited', { minutes: String(wait) })}
        </div>
      ) : null}
    </div>
  );
}
