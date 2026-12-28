/**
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
