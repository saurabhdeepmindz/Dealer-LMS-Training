/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/components/ui/ActionBar/ActionBar.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-007-FE-19
 * @story US-CUS01-007
 * @contract none
 * @slice 7  @action new  @kind component
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

import { AppLink } from '@/components/ui/AppLink';
import type { ReactElement } from 'react';

export interface ActionButton {
  readonly label: string;
  readonly href?: string;
  readonly onClick?: () => void;
  readonly disabled?: boolean;
  readonly testId?: string;
}

export interface ActionBarProps {
  readonly primary?: ActionButton;
  readonly secondary?: ActionButton;
}

function Button({ button, secondary }: { button: ActionButton; secondary: boolean }): ReactElement {
  const testId = button.testId ? { 'data-testid': button.testId } : {};
  if (button.href && !button.disabled) {
    return (
      <AppLink className={secondary ? 'cx-btn sec' : 'cx-btn'} href={button.href} onClick={button.onClick} {...testId}>
        {button.label}
      </AppLink>
    );
  }
  const classes = ['cx-btn', secondary ? 'sec' : '', button.disabled ? 'dis' : ''].filter(Boolean).join(' ');
  return (
    <button type="button" className={classes} disabled={button.disabled} onClick={button.onClick} {...testId}>
      {button.label}
    </button>
  );
}

/**
 * Class RTM: ST-CUS01-007-FE-19 | US-CUS01-007 | none | criteria none of its own (platform controls apply)
 * @class ActionBar
 * In plain words: The bottom bar with the primary and the secondary button.
 * @dependencies UseText (ST-CUS01-007-FE-11)
 */
export function ActionBar({ primary, secondary }: ActionBarProps): ReactElement {
  return (
    <div className="cx-action">
      {primary ? <Button button={primary} secondary={false} /> : null}
      {secondary ? <Button button={secondary} secondary /> : null}
    </div>
  );
}
