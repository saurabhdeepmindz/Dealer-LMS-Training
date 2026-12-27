/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/components/shared/AssistantGreeting/AssistantGreeting.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-007-FE-18
 * @story US-CUS01-007
 * @contract none
 * @slice 7  @action new  @kind component
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

'use client';

import type { ReactElement } from 'react';
import { OutputEncoder } from '@/components/shared/OutputEncoder';
import { useLook } from '@/providers/tenant.provider';

export interface AssistantGreetingProps {
  /** The greeting (already in the chosen language). */
  readonly text: string;
  readonly variant?: 'full' | 'compact';
}

/**
 * Class RTM: ST-CUS01-007-FE-18 | US-CUS01-007 | none | criteria none of its own (platform controls apply)
 * @class AssistantGreeting
 * In plain words: The card with the assistant name, the label and the greeting; a compact form for inner screens.
 * @dependencies UseText (ST-CUS01-007-FE-11)
 */
export function AssistantGreeting({ text, variant = 'full' }: AssistantGreetingProps): ReactElement {
  const look = useLook();
  const compact = variant === 'compact';
  const initial = (Array.from(look.assistantName)[0] ?? 'A').toUpperCase();
  return (
    <div className={compact ? 'cx-asst compact' : 'cx-asst'}>
      <span className={compact ? 'cx-avatar sm' : 'cx-avatar '} aria-hidden="true">
        {initial}
      </span>
      <div style={{ minWidth: 0 }}>
        <div className="cx-asst-name">
          <OutputEncoder text={look.assistantName} />
          {look.assistantLabel ? (
            <>
              {' '}
              <span>
                · <OutputEncoder text={look.assistantLabel} />
              </span>
            </>
          ) : null}
        </div>
        <div className="cx-asst-text">
          <OutputEncoder text={text} />
        </div>
      </div>
    </div>
  );
}
