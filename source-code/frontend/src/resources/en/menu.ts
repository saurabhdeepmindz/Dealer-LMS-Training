/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/resources/en/states.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-007-FE-02
 * @story US-CUS02-007
 * @contract none
 * @slice 7  @action new  @kind resource
 * @hf HF-CUS-20-menu.html  (states: main, hindi-labels, certificate-earned)
 */
/**
 * Class RTM: ST-CUS02-007-FE-02 | US-CUS02-007 | none | criteria none of its own (platform controls apply)
 * @class MenuTextEn
 * In plain words: The English text of the menu and the exit question. A name, a number or a percent is passed in, never joined by the screen.
 * @dependencies none beyond the platform base
 */
export const menuTextEn: Readonly<Record<string, string>> = {
  'menu.title': 'Menu',
  'menu.assistant': 'Hi {name}. Change the language, see your progress or finish for now.',
  'menu.assistantNoName': 'Change the language, see your progress or finish for now.',
  'menu.language': 'Language',
  'menu.langEn': 'English',
  'menu.langHi': 'हिन्दी',
  'menu.progress.title': 'My progress',
  'menu.progress.sub': 'Stage {started} of {total} started, {done} lesson done',
  'menu.progress.subMany': 'Stage {started} of {total} started, {done} lessons done',
  'menu.progress.none': 'Nothing started yet. Open the lessons to begin.',
  'menu.progress.loading': 'Loading',
  'menu.progress.error': 'Could not load your progress. Open it to try again.',
  'menu.cert.title': 'My certificate',
  'menu.cert.notYet': 'Not yet earned',
  'menu.cert.earned': 'Safety Ready certificate',
  'menu.exit.title': 'Exit session',
  'menu.exit.sub': 'Finish for now',
  'menu.exit.confirmTitle': 'Exit session?',
  'menu.exit.confirmBody': 'Your progress is saved. You will need to enter your mobile number again to come back.',
  'menu.exit.stay': 'Stay here',
  'menu.exit.confirm': 'Exit session',
  'menu.exit.close': 'Close',
};
