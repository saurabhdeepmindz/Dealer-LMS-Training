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
export const stageTextHi: Readonly<Record<string, string>> = {
  'stage.title': 'चरण {order} पूरा',
  'stage.tips.all': 'आपने {stage} की {total} में से सभी {seen} टिप देख लीं।',
  'stage.tips.some': 'आपने {stage} की {total} में से {seen} टिप देखीं।',
  'stage.guide.done': 'बहुत बढ़िया, {name}! आपने {stage} पूरा किया।',
  'stage.guide.doneNoName': 'बहुत बढ़िया! आपने {stage} पूरा किया।',
  'stage.guide.bike': 'अब अपनी बाइक को देखते हैं।',
  'stage.guide.quiz': 'अब एक छोटी क्विज़। समय की कोई सीमा नहीं है, और आप कोई भी सवाल छोड़ सकते हैं।',
  'stage.guide.next': 'आगे: {stage}।',
  'stage.next': 'आगे: {stage}',
  'stage.result.see': 'मेरा परिणाम देखें',
  'stage.result.title': 'क्विज़ परिणाम: {total} में से {score}',
  'stage.result.titleNoTotal': 'क्विज़ परिणाम: {score}',
  'stage.result.pass': 'पास होने के लिए {total} में से {passMark}',
  'stage.result.passNoTotal': 'पास अंक {passMark}',
  'stage.result.ring': '{percent}%',
  'stage.home': 'होम पर वापस',
  'stage.state.done': 'पूरा',
  'stage.state.open': 'अभी खुला',
  'stage.state.locked': 'बंद',
  'stage.loading': 'लोड हो रहा है',
  'stage.error.title': 'यह पेज लोड नहीं हो सका',
  'stage.error.body': 'अपना नेटवर्क जाँचें और फिर कोशिश करें।',
  'stage.error.retry': 'फिर कोशिश करें',
  'comingSoon.feature.quiz': 'क्विज़',
  'comingSoon.feature.other': 'यह भाग',
  'comingSoon.heading': 'जल्द आ रहा है',
  'comingSoon.body': 'यह अभी तैयार नहीं है। यह अगले रिलीज़ में आएगा।',
  'comingSoon.back': 'होम पर वापस',
};
