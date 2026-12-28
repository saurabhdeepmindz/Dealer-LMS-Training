/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/app/(customer)/layout.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS02-008-FE-01
 * @story US-CUS02-008
 * @contract none
 * @slice 8  @action new  @kind lib
 * @hf HF-CUS-21-are-you-still-there.html  (states: main, counter-in-the-last-5-seconds-red, hindi-text)
 */

/**
 * Class RTM: ST-CUS02-008-FE-01 | US-CUS02-008 | none | criteria none of its own (platform controls apply)
 * @class CustomerLayout
 * In plain words: A small shared helper of the front end. Others use it: Wraps every signed-in route in CustomerShell with the idle notice.
 * @dependencies IdleNotice (ST-CUS02-008-FE-02); Session (LLD-EPIC-PLT-01, ST-PLT01-010-BE-05); SessionExpiredHandler (ST-CUS02-007-FE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CustomerLayout {

  /**
   * @story US-CUS02-008  @contract none  @subtask ST-CUS02-008-FE-01
   * In plain words: wraps every signed-in route in the customer shell with the idle notice
   * @dependencies IdleNotice (ST-CUS02-008-FE-02); Session (LLD-EPIC-PLT-01, ST-PLT01-010-BE-05); SessionExpiredHandler (ST-CUS02-007-FE-07)
   */
  render(): void {
    // TODO: 1 Render CustomerShell around the children; host IdleNotice driven by useIdleTimer.
    // TODO: 2 A server refusal (401) goes to Session ended through SessionExpiredHandler.
  }
}

<mark class="fix">// @fix DEF-CUS-001
// The pseudo-code does not hold these lines word for word. The accepted change to the code, to be carried in here:
/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/app/(customer)/layout.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-008-FE-01
 * @story US-CUS02-008
 * @contract none
 * @slice 8  @action new  @kind lib
 * @hf HF-CUS-21-are-you-still-there.html  (states: main, counter-in-the-last-5-seconds-red, hindi-text)
 */
<mark class="fix">// @fix DEF-CUS-001
<del>import type { ReactNode } from 'react';</del>
import { Suspense, type ReactNode } from 'react';
</mark>
import { IdleGuard } from '@/features/auth';

/**
 * Class RTM: ST-CUS02-008-FE-01 | US-CUS02-008 | none | criteria none of its own (platform controls apply)
 * @class CustomerLayout
 * In plain words: A small shared helper of the front end. Others use it: Wraps every signed-in route in CustomerShell with the idle notice.
 * @dependencies IdleNotice (ST-CUS02-008-FE-02); Session (LLD-EPIC-PLT-01, ST-PLT01-010-BE-05); SessionExpiredHandler (ST-CUS02-007-FE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export default function CustomerLayout({ children }: { children: ReactNode }) {
<mark class="fix">// @fix DEF-CUS-001
<del>  return <IdleGuard>{children}</IdleGuard>;</del>
  // IdleGuard reads the path, which is not known at build time on the lesson route.
  return (
    <Suspense fallback={<div className="cx-app" aria-busy="true" />}>
      <IdleGuard>{children}</IdleGuard>
    </Suspense>
  );
</mark>
}

</mark>
