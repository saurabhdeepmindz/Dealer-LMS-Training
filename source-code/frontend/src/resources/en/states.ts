/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/resources/en/states.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-010-FE-04
 * @story US-CUS02-010
 * @contract none
 * @slice 10  @action new  @kind resource
 * @hf HF-CUS-23-error-offline-empty-and-slow-network-sta.html  (states: main, each-card-is-a-state-of-a-real-screen)
 */
/**
 * Class RTM: ST-CUS02-010-FE-04 | US-CUS02-010 | none | criteria none of its own (platform controls apply)
 * @class StatesTextEn
 * In plain words: The English text of the state cards, the review page and the session-ended page.
 * @dependencies none beyond the platform base
 */
export const statesTextEn: Readonly<Record<string, string>> = {
  'states.offline.title': 'You are offline',
  'states.offline.body': 'We cannot reach the internet. Your answers are kept and will be sent when you are back online.',
  'states.offline.action': 'Try again',
  'states.server.title': 'Something went wrong on our side',
  'states.server.body': 'This is not your fault. Please try again in a moment.',
  'states.server.action': 'Try again',
  'states.empty.title': 'Nothing here yet',
  'states.empty.body': 'Finish the Awareness stage and your first results will show here.',
  'states.empty.action': 'Go to the lessons',
  'states.slow.title': 'This is taking longer than usual',
  'states.slow.body': 'Your connection looks slow. We are still trying.',
  'states.slow.action': 'Keep waiting',
  'states.codeFailed.title': 'We could not send the code',
  'states.codeFailed.body': 'Check your mobile number and try again. You can also ask the dealer for help.',
  'states.codeFailed.action': 'Check my number',
  'states.blocked.title': 'Microphone or camera is blocked',
  'states.blocked.body': 'To speak to the assistant, allow the microphone in your phone settings. You can type your question instead.',
  'states.blocked.action': 'Type instead',
  'states.review.title': 'Messages the customer can see',
  'states.review.sub': 'One card for each situation.',
  'states.review.mapSub': 'Each card is a state of a real screen. Tap a row to open that state.',
  'states.review.note': 'Where a real screen has no state of its own yet, the row opens the screen where the message would appear.',
  'states.review.shownOn': 'Shown on: {screen}',
  'states.ended.title': 'Your session has ended',
  'states.ended.thanks': 'Thank you, {name}. Your progress is saved. Your details are no longer shown on this screen.',
  'states.ended.thanksNoName': 'Thank you. Your progress is saved. Your details are no longer shown on this screen.',
  'states.ended.kioskReturn': 'Returning to the start in {seconds} seconds',
  'states.ended.phoneLine': 'You can come back any time. Enter your mobile number and you will continue where you left off.',
  'states.ended.startAgain': 'Start again',
  'error.network': 'We cannot reach the internet. Please check your signal and try again.',
  'error.server': 'Something went wrong on our side. This is not your fault. Please try again in a moment.',
  'error.validation': 'Some details are not right. Please check them and try again.',
  'error.notFound': 'We could not find that. Please go back and try again.',
  'error.rateLimited': 'Too many tries. Please wait a little and try again.',
  'error.session': 'Your session has ended. Please start again.',
  'error.forbidden': 'You cannot do that here.',
  'error.unknown': 'Something went wrong. Please try again.',
  'error.codeFailed': 'We could not send the text message. Check the number and your signal, then try again.',
};
