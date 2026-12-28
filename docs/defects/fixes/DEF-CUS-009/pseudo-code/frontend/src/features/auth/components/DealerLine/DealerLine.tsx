/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/DealerLine/DealerLine.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-007-FE-03
 * @story US-CUS01-007
 * @contract API-AUTH-09
 * @slice 7  @action new  @kind component
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

/**
 * Class RTM: ST-CUS01-007-FE-03 | US-CUS01-007 | API-AUTH-09 | criteria none of its own (platform controls apply)
 * @class DealerLine
 * In plain words: Shows 'You are at <dealer>' as read-only text.
 * @dependencies OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function DealerLine(): unknown {

  /**
   * @story US-CUS01-007  @contract API-AUTH-09  @subtask ST-CUS01-007-FE-03
   * In plain words: draws the dealer line
   * @dependencies OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01)
   */
  function render(): void {
    // TODO: Dealer name from the entry answer, shown as plain text through OutputEncoder.render; not
    //       an input.
  }
}

<mark class="fix">// @fix DEF-CUS-009
// The pseudo-code does not hold these lines word for word. The accepted change to the code, to be carried in here:
/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/DealerLine/DealerLine.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-007-FE-03
 * @story US-CUS01-007
 * @contract API-AUTH-09
 * @slice 7  @action new  @kind component
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

'use client';

import type { ReactElement } from 'react';
import { AlertBanner } from '@/components/ui/AlertBanner';
import { OutputEncoder } from '@/components/shared/OutputEncoder';
import { makeText, splitSlot, useLanguage } from '@/lib/use-text';
import type { LanguageStore } from '@/store/language.store';
import { languageStore } from '@/store/language.store';

export interface DealerLineProps {
  /** The dealer name from the entry answer. */
  readonly name: string;
  /** `register` is the grey line of the registration, consent and code screens; `kiosk` is the information box of the welcome screen. */
  readonly variant?: 'register' | 'kiosk';
  readonly store?: LanguageStore;
}

/**
 * Class RTM: ST-CUS01-007-FE-03 | US-CUS01-007 | API-AUTH-09 | criteria none of its own (platform controls apply)
 * @class DealerLine
 * In plain words: Shows 'You are at <dealer>' as read-only text.
 * @dependencies OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01)
 */
export function DealerLine({ name, variant = 'register', store = languageStore }: DealerLineProps): ReactElement | null {
  const language = useLanguage(store);
  if (!name.trim()) return null;
  const t = makeText({ current: () => language });
  const text = t(variant === 'kiosk' ? 'auth.welcome.dealerKiosk' : 'auth.register.dealerAt');
  const [before, after] = splitSlot(text, 'dealer') ?? [text, ''];
<mark class="fix">// @fix DEF-CUS-009
  const pin = <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></>;
</mark>
  return (
<mark class="fix">// @fix DEF-CUS-009
<del>    <AlertBanner kind={variant === 'kiosk' ? 'info' : 'plain'}></del>
    <AlertBanner kind={variant === 'kiosk' ? 'info' : 'plain'} icon={pin}>
</mark>
      {before}
      <strong>
        <OutputEncoder text={name} />
      </strong>
      {after}
    </AlertBanner>
  );
}

</mark>
