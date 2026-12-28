/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/components/ui/AlertBanner/AlertBanner.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-007-FE-20
 * @story US-CUS01-007
 * @contract none
 * @slice 7  @action new  @kind component
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

/**
 * Class RTM: ST-CUS01-007-FE-20 | US-CUS01-007 | none | criteria none of its own (platform controls apply)
 * @class AlertBanner
 * In plain words: A message box with a kind (info, warning, error).
 * @dependencies UseText (ST-CUS01-007-FE-11); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function AlertBanner(): unknown {

  /**
   * @story US-CUS01-007  @contract none  @subtask ST-CUS01-007-FE-20
   * In plain words: draws an alert
   * @dependencies UseText (ST-CUS01-007-FE-11); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01)
   */
  function render(): void {
    // TODO: Kind decides the colour and role; text from UseText; shown as plain text
    //       (OutputEncoder.render). Optional action buttons (Try again, Change number).
  }
}

<mark class="fix">// @fix DEF-CUS-009
// The pseudo-code does not hold these lines word for word. The accepted change to the code, to be carried in here:
/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/components/ui/AlertBanner/AlertBanner.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-007-FE-20
 * @story US-CUS01-007
 * @contract none
 * @slice 7  @action new  @kind component
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

import type { ReactElement, ReactNode } from 'react';
import { OutputEncoder } from '@/components/shared/OutputEncoder';

export type AlertKind = 'info' | 'warn' | 'err' | 'plain';

export interface AlertBannerProps {
  readonly kind: AlertKind;
  readonly title?: string;
  /** Plain text (shown through OutputEncoder). */
  readonly text?: string;
  /** Ready-made content used instead of `text`, for a text with a bold name inside. */
  readonly children?: ReactNode;
  /** Buttons under the box (Try again, Change number). */
  readonly actions?: ReactNode;
<mark class="fix">// @fix DEF-CUS-009
  /** Shapes of another icon than the one of the kind. */
  readonly icon?: ReactNode;
</mark>
}

const PATHS: Record<AlertKind, string> = {
  info: 'M12 8v.01M11 12h1v5h1M12 3a9 9 0 100 18 9 9 0 000-18z',
  warn: 'M12 9v4M12 17h.01M10.3 3.9L2.4 18a2 2 0 001.7 3h15.8a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z',
  err: 'M12 8v5M12 16h.01M12 3a9 9 0 100 18 9 9 0 000-18z',
  plain: 'M12 8v.01M11 12h1v5h1M12 3a9 9 0 100 18 9 9 0 000-18z',
};

/**
 * Class RTM: ST-CUS01-007-FE-20 | US-CUS01-007 | none | criteria none of its own (platform controls apply)
 * @class AlertBanner
 * In plain words: A message box with a kind (info, warning, error).
 * @dependencies UseText (ST-CUS01-007-FE-11); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01)
 */
<mark class="fix">// @fix DEF-CUS-009
<del>export function AlertBanner({ kind, title, text, children, actions }: AlertBannerProps): ReactElement {</del>
export function AlertBanner({ kind, title, text, children, actions, icon }: AlertBannerProps): ReactElement {
</mark>
  const box = (
    <div
      className={kind === 'plain' ? 'cx-alert' : `cx-alert ${kind}`}
      role={kind === 'err' ? 'alert' : 'status'}
      style={kind === 'plain' ? { background: 'var(--neutral-50)', borderColor: 'var(--stroke-100)' } : undefined}
    >
      <svg className="ic" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
<mark class="fix">// @fix DEF-CUS-009
<del>        <path d={PATHS[kind]} /></del>
        {icon ?? <path d={PATHS[kind]} />}
</mark>
      </svg>
      <div>
        {title ? (
          <>
            <strong>
              <OutputEncoder text={title} />
            </strong>
            <br />
          </>
        ) : null}
        {children ?? <OutputEncoder text={text} />}
      </div>
    </div>
  );
  if (!actions) return box;
  return (
    <>
      {box}
      <div style={{ marginTop: 8 }}>{actions}</div>
    </>
  );
}

</mark>
