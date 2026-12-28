/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/resources/{en,hi}/programme-lesson.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-009-FE-10
 * @story US-CUS03-009
 * @contract none
 * @slice 9  @action new  @kind resource
 * @hf HF-CUS-06-lesson-tip-awareness.html  (states: main, hindi-text, picture-slow-to-load, skipped-tips-offered-again)
 */
/**
 * Class RTM: ST-CUS03-009-FE-10 | US-CUS03-009 | none | criteria none of its own (platform controls apply)
 * @class LessonTextEn
 * In plain words: The English text of the tip screens and of the skipped-tips notice. A number, a stage name or a list is passed in, never joined by the screen; no stage name is written here (the names come from the tenant).
 * @dependencies none beyond the platform base
 */
export const lessonTextEn: Readonly<Record<string, string>> = {
  'lesson.back': 'Back',
  'lesson.safetyTips': 'Safety tips',
  'lesson.tipOf': 'Tip {current} of {total}',
  'lesson.continue': 'Continue',
  'lesson.finish': 'Finish',
  'lesson.skip': 'Skip',
  'lesson.pictureLabel': 'Picture: {alt}',
  'lesson.aiTag': 'AI-generated picture',
  'lesson.pictureLoading': 'Picture is loading, slow network. The tip and the audio are ready.',
  'lesson.pictureSlow': 'The picture is slow to load. You can carry on without it; it shows when the network is back.',
  'lesson.state.current': 'This tip',
  'lesson.state.seen': 'Seen',
  'lesson.state.skipped': 'Skipped',
  'lesson.state.todo': 'Not seen yet',
  'lesson.bar.label': 'Tip {current} of {total}',
  'lesson.skipped.lead': 'You skipped {count} tips: {list}.',
  'lesson.skipped.leadOne': 'You skipped tip {list}.',
  'lesson.skipped.ask': 'Do you want to go back to them before you finish?',
  'lesson.skipped.askOne': 'Do you want to go back to it before you finish?',
  'lesson.skipped.stays': '{stage} stays open until the skipped tips are seen.',
  'lesson.skipped.goBack': 'Go back to skipped tips',
  'lesson.skipped.notNow': 'Not now',
  'lesson.loading': 'Your tip is loading',
  'lesson.error.title': 'We could not load this tip',
  'lesson.error.body': 'Please check your network and try again.',
  'lesson.error.retry': 'Try again',
  'lesson.save.error': 'We could not save your answer. Please try again.',
  'lesson.save.queued': 'No network. Your answer is kept and will be sent when you are online again.',
  'lesson.noTips': 'There are no tips in this lesson yet.',
};
