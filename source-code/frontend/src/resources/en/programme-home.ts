/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/resources/{en,hi}/programme-home.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-008-FE-14
 * @story US-CUS03-008
 * @contract none
 * @slice 8  @action new  @kind resource
 * @hf HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html  (states: main, first-visit, all-stages-done, s-3-6-10-and-15-stages, hindi-text)
 */
/**
 * Class RTM: ST-CUS03-008-FE-14 | US-CUS03-008 | none | criteria none of its own (platform controls apply)
 * @class HomeTextEn
 * In plain words: The English text of the home screen and of the guide card line. A name, a number or a time is passed in, never joined by the screen; no stage name is written here (the names come from the tenant).
 * @dependencies none beyond the platform base
 */
export const homeTextEn: Readonly<Record<string, string>> = {
  'home.greeting': 'Hello, {name}',
  'home.greetingNoName': 'Hello',
  'home.guide.back': 'Great to see you again, {name}!',
  'home.guide.backNoName': 'Great to see you again!',
  'home.guide.continue': 'Great to see you again, {name}! Let\'s carry on with {stage}.',
  'home.guide.continueNoName': 'Great to see you again! Let\'s carry on with {stage}.',
  'home.guide.time': 'It takes about {minutes} minutes.',
  'home.guide.first': 'Welcome, {name}! There are {count} short stages. Let\'s start with {stage}.',
  'home.guide.firstNoName': 'Welcome! There are {count} short stages. Let\'s start with {stage}.',
  'home.guide.allDone': 'Well done, {name}! You finished all {count} stages and passed the quiz. Your certificate is ready.',
  'home.guide.allDoneNoName': 'Well done! You finished all {count} stages and passed the quiz. Your certificate is ready.',
  'home.guide.allDoneNoCert': 'Well done, {name}! You finished all {count} stages.',
  'home.guide.allDoneNoCertNoName': 'Well done! You finished all {count} stages.',
  'home.state.done': 'Done',
  'home.state.open': 'Open now',
  'home.state.locked': 'Locked',
  'home.next.continue': 'Continue: {lesson}',
  'home.next.start': 'Start: {lesson}',
  'home.next.open': 'Open {stage}',
  'home.next.certificate': 'See my certificate',
  'home.next.quizAgain': 'Take the quiz again',
  'home.order.note': 'Stages open in order.',
  'home.firstVisit.title': 'Your profile is ready.',
  'home.firstVisit.body': 'Your progress is saved each time you finish a tip, so you can stop and come back.',
  'home.locked.notice': 'Finish {stage} first.',
  'home.locked.noticeGeneral': 'Finish the stage before it first.',
  'home.fold.done': 'Completed stages ({done} of {total})',
  'home.fold.next': 'Your next stage',
  'home.fold.coming': 'Coming up ({count})',
  'home.fold.showAll': 'Show all {count} coming up',
  'home.fold.showFewer': 'Show fewer',
  'home.parts.one': '1 part',
  'home.parts.many': '{count} parts',
  'home.minutes': '{minutes} min',
  'home.loading': 'Loading your stages',
  'home.error.title': 'We could not load your stages',
  'home.error.body': 'This is not your fault. Please try again.',
  'home.error.retry': 'Try again',
  'home.empty': 'There are no stages to show yet.',
  'guide.subtitle': 'Guide & transcript',
  'guide.sound.on': 'Sound on',
  'guide.sound.off': 'Sound off',
  'guide.open': 'Open guide and transcript',
  'guide.close': 'Close guide and transcript',
  'guide.transcript': 'Transcript',
  'guide.ask': 'Ask',
  'home.count.1': 'one',
  'home.count.2': 'two',
  'home.count.3': 'three',
  'home.count.4': 'four',
  'home.count.5': 'five',
  'home.count.6': 'six',
  'home.count.7': 'seven',
  'home.count.8': 'eight',
  'home.count.9': 'nine',
  'home.count.10': 'ten',
};
