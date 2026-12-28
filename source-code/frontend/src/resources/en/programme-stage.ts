/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/resources/{en,hi}/programme-stage.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-011-FE-07
 * @story US-CUS03-011
 * @contract none
 * @slice 11  @action new  @kind resource
 * @hf HF-CUS-08-stage-complete.html  (states: awareness-complete, education-complete, assessment-complete-shown-with-the-result-instead)
 */

/**
 * Class RTM: ST-CUS03-011-FE-07 | US-CUS03-011 | none | criteria none of its own (platform controls apply)
 * @class StageText
 * In plain words: The screen text for one language.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export const stageTextEn: Readonly<Record<string, string>> = {
  'stage.title': 'Stage {order} complete',
  'stage.tips.all': 'You have seen all {seen} of {total} tips in {stage}.',
  'stage.tips.some': 'You have seen {seen} of {total} tips in {stage}.',
  'stage.guide.done': 'Well done, {name}! You finished {stage}.',
  'stage.guide.doneNoName': 'Well done! You finished {stage}.',
  'stage.guide.bike': 'Next, let us look at your own bike.',
  'stage.guide.quiz': 'Now a short quiz. There is no timer, and you can skip any question.',
  'stage.guide.next': 'Next: {stage}.',
  'stage.next': 'Next: {stage}',
  'stage.result.see': 'See my result',
  'stage.result.title': 'Quiz result: {score} out of {total}',
  'stage.result.titleNoTotal': 'Quiz result: {score}',
  'stage.result.pass': 'Pass mark {passMark} of {total}',
  'stage.result.passNoTotal': 'Pass mark {passMark}',
  'stage.result.ring': '{percent}%',
  'stage.home': 'Back to home',
  'stage.state.done': 'Done',
  'stage.state.open': 'Open now',
  'stage.state.locked': 'Locked',
  'stage.loading': 'Loading',
  'stage.error.title': 'Could not load this page',
  'stage.error.body': 'Check your network and try again.',
  'stage.error.retry': 'Try again',
  'comingSoon.feature.quiz': 'Quiz',
  'comingSoon.feature.other': 'This part',
  'comingSoon.heading': 'Coming soon',
  'comingSoon.body': 'This is not ready yet. It comes in a later release.',
  'comingSoon.back': 'Back to home',
};
