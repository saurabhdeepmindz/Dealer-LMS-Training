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
 * @class LessonTextHi
 * In plain words: The Hindi text of the tip screens and of the skipped-tips notice, with the same keys and holes as the English.
 * @dependencies none beyond the platform base
 */
export const lessonTextHi: Readonly<Record<string, string>> = {
  'lesson.back': 'वापस',
  'lesson.safetyTips': 'सुरक्षा सुझाव',
  'lesson.tipOf': 'सुझाव {current} / {total}',
  'lesson.continue': 'जारी रखें',
  'lesson.finish': 'पूरा करें',
  'lesson.skip': 'छोड़ें',
  'lesson.pictureLabel': 'तस्वीर: {alt}',
  'lesson.aiTag': 'AI से बनी तस्वीर',
  'lesson.pictureLoading': 'तस्वीर लोड हो रही है, नेटवर्क धीमा है। सुझाव और ऑडियो तैयार हैं।',
  'lesson.pictureSlow': 'तस्वीर धीमी लोड हो रही है। आप इसके बिना आगे बढ़ सकते हैं; नेटवर्क आने पर यह दिखेगी।',
  'lesson.state.current': 'यह सुझाव',
  'lesson.state.seen': 'देखा',
  'lesson.state.skipped': 'छोड़ा',
  'lesson.state.todo': 'अभी नहीं देखा',
  'lesson.bar.label': 'सुझाव {current} / {total}',
  'lesson.skipped.lead': 'आपने {count} सुझाव छोड़े: {list}।',
  'lesson.skipped.leadOne': 'आपने सुझाव {list} छोड़ा।',
  'lesson.skipped.ask': 'क्या आप पूरा करने से पहले उन पर वापस जाना चाहते हैं?',
  'lesson.skipped.askOne': 'क्या आप पूरा करने से पहले उस पर वापस जाना चाहते हैं?',
  'lesson.skipped.stays': 'छोड़े गए सुझाव देखने तक {stage} खुला रहता है।',
  'lesson.skipped.goBack': 'छोड़े गए सुझावों पर वापस जाएँ',
  'lesson.skipped.notNow': 'अभी नहीं',
  'lesson.loading': 'आपका सुझाव लोड हो रहा है',
  'lesson.error.title': 'हम यह सुझाव लोड नहीं कर सके',
  'lesson.error.body': 'कृपया अपना नेटवर्क जाँचें और फिर से कोशिश करें।',
  'lesson.error.retry': 'फिर से कोशिश करें',
  'lesson.save.error': 'हम आपका उत्तर सहेज नहीं सके। कृपया फिर से कोशिश करें।',
  'lesson.save.queued': 'नेटवर्क नहीं है। आपका उत्तर रखा गया है और ऑनलाइन होने पर भेजा जाएगा।',
  'lesson.noTips': 'इस पाठ में अभी कोई सुझाव नहीं है।',
};
