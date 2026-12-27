/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/app/(customer)/ended/page.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-009-FE-01
 * @story US-CUS02-009
 * @contract none
 * @slice 9  @action new  @kind route
 * @hf HF-CUS-22-session-ended.html  (states: main, kiosk-with-automatic-return, phone-with-a-come-back-any-time-line)
 */
import { CustomerShell } from '@/components/layout/CustomerShell';
import { SessionEndedPage } from '@/features/auth';

/**
 * Class RTM: ST-CUS02-009-FE-01 | US-CUS02-009 | none | criteria none of its own (platform controls apply)
 * @class EndedRoute
 * In plain words: A thin route: it renders the session-ended page. It holds no logic and reads no personal detail.
 * @dependencies SessionEndedPage (ST-CUS02-009-FE-02)
 */
export default function EndedRoute() {
  return (
    <CustomerShell>
      <SessionEndedPage />
    </CustomerShell>
  );
}
