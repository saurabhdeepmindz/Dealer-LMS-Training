/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/app/(customer)/assessment/page.tsx
 * @lld-synced v0.1
 * @story   US-CUS03-011
 * @status  built
 * @hf none
 *
 * In plain words: the quiz screens come in a later release; until then the quiz address opens the placeholder, so that no button leads to a missing page.
 */
import { redirect } from 'next/navigation';
import { comingSoonPath } from '@/constants/addressMap';

export default function AssessmentRoute(): never {
  redirect(comingSoonPath('quiz'));
}
