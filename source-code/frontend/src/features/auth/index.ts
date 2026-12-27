/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/index.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-007-FE-08
 * @story US-CUS01-007
 * @contract none
 * @slice 7  @action extend  @kind lib
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

/**
 * Class RTM: ST-CUS01-007-FE-08 | US-CUS01-007 | none | criteria none of its own (platform controls apply)
 * @class AuthFeatureDoor
 * In plain words: The public door of the auth feature (F7).
 * @dependencies WelcomePage (ST-CUS01-007-FE-02); RegisterPage (ST-CUS01-008-FE-02); ConsentPage (ST-CUS01-009-FE-02); CodePage (ST-CUS01-010-FE-02); ConsentApi (ST-CUS01-009-FE-06); ProfileApi (ST-CUS01-007-FE-06)
 */
export { WelcomePage } from '@/features/auth/components/WelcomePage';
export { RegisterPage } from '@/features/auth/components/RegisterPage';
export { ConsentPage } from '@/features/auth/components/ConsentPage';
export { CodePage } from '@/features/auth/components/CodePage';
export { IdleGuard } from '@/features/auth/components/IdleGuard';
export { MenuPage } from '@/features/auth/components/MenuPage';
export { SessionEndedPage } from '@/features/auth/components/SessionEndedPage';
export { ConsentApi } from '@/features/auth/services/consent.service';
export { ProfileApi } from '@/features/auth/services/profile.service';
export type { Language, EntryAnswer, ConsentNotice, ConsentValues, SignedInAnswer, RegisterAnswer, CodeRequestAnswer } from '@/features/auth/types/auth.types';
