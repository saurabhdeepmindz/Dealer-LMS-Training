/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/constants/addressMap.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-007-FE-22
 * @story US-CUS01-007
 * @contract none
 * @slice 7  @action extend  @kind lib
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 *
 * Extended by ST-CUS03-008-FE-13 (US-CUS03-008, @lld EPIC-CUS-03 v0.1, @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/constants/addressMap.ts): the lesson, stage-complete and assessment addresses.
 */

/**
 * Class RTM: ST-CUS01-007-FE-22 | US-CUS01-007 | none | criteria none of its own (platform controls apply)
 * @class AddressMap
 * In plain words: The one list of screen addresses.
 * @dependencies none beyond the platform base
 */
// All page addresses are written here, once (rule F18). Add each address as its page is built.
export const ROUTES = {
  welcome: '/',
  register: '/register',
  consent: '/consent',
  code: '/code',
  home: '/home',
  menu: '/menu',
  ended: '/ended',
  certificate: '/certificate',
  /** The lesson and stage-complete addresses of the learning screens (written once here; fill them in with learnLessonPath and learnCompletePath). */
  learnLesson: '/learn/:stage/:lesson',
  learnComplete: '/learn/:stage/complete',
  assessment: '/assessment',
  /** The one placeholder of the parts a later release builds (comingSoonPath). */
  comingSoon: '/coming-soon',
} as const;

export const LEGACY_ADDRESSES: Record<string, string> = {};

/** AddressMap.routes: an address with its parameters (the dealer token and the language travel in the address, never in storage). */
export function routeWith(path: string, params?: Readonly<Record<string, string | undefined>>): string {
  const parts = Object.entries(params ?? {})
    .filter(([, v]) => typeof v === 'string' && v !== '')
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v as string)}`);
  return parts.length ? `${path}?${parts.join('&')}` : path;
}

const idOf = (value: string): string => {
  if (typeof value !== 'string' || value.trim() === '') throw new Error('An address needs a stage and a lesson id that are not empty.');
  return encodeURIComponent(value);
};

/** RoutesMap.learnLesson: the address of one lesson of one stage; the ids come from the server answer and are encoded. */
export function learnLessonPath(stageId: string, lessonId: string): string {
  return ROUTES.learnLesson.replace(':stage', idOf(stageId)).replace(':lesson', idOf(lessonId));
}

/** RoutesMap.learnComplete: the address of the stage-complete screen of one stage. */
export function learnCompletePath(stageId: string): string {
  return ROUTES.learnComplete.replace(':stage', idOf(stageId));
}

/** The placeholder address of one part that is not built yet. */
export function comingSoonPath(feature: string): string {
  return routeWith(ROUTES.comingSoon, { feature });
}
