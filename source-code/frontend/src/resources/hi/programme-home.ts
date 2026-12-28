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
 * @class HomeTextHi
 * In plain words: The Hindi text of the home screen and of the guide card line (to be read by a Hindi speaker). A name, a number or a time is passed in, never joined by the screen; no stage name is written here (the names come from the tenant).
 * @dependencies none beyond the platform base
 */
export const homeTextHi: Readonly<Record<string, string>> = {
  'home.greeting': 'नमस्ते, {name}',
  'home.greetingNoName': 'नमस्ते',
  'home.guide.back': 'आपको फिर देखकर अच्छा लगा, {name}!',
  'home.guide.backNoName': 'आपको फिर देखकर अच्छा लगा!',
  'home.guide.continue': 'आपको फिर देखकर अच्छा लगा, {name}! चलिए {stage} जारी रखते हैं।',
  'home.guide.continueNoName': 'आपको फिर देखकर अच्छा लगा! चलिए {stage} जारी रखते हैं।',
  'home.guide.time': 'इसमें लगभग {minutes} मिनट लगते हैं।',
  'home.guide.first': 'स्वागत है, {name}! यहाँ {count} छोटे चरण हैं। चलिए {stage} से शुरू करते हैं।',
  'home.guide.firstNoName': 'स्वागत है! यहाँ {count} छोटे चरण हैं। चलिए {stage} से शुरू करते हैं।',
  'home.guide.allDone': 'शाबाश, {name}! आपने सभी {count} चरण पूरे किए और क्विज़ पास किया। आपका प्रमाणपत्र तैयार है।',
  'home.guide.allDoneNoName': 'शाबाश! आपने सभी {count} चरण पूरे किए और क्विज़ पास किया। आपका प्रमाणपत्र तैयार है।',
  'home.guide.allDoneNoCert': 'शाबाश, {name}! आपने सभी {count} चरण पूरे किए।',
  'home.guide.allDoneNoCertNoName': 'शाबाश! आपने सभी {count} चरण पूरे किए।',
  'home.state.done': 'पूरा',
  'home.state.open': 'अभी खुला',
  'home.state.locked': 'बंद',
  'home.next.continue': 'जारी रखें: {lesson}',
  'home.next.start': 'शुरू करें: {lesson}',
  'home.next.open': '{stage} खोलें',
  'home.next.certificate': 'मेरा प्रमाणपत्र देखें',
  'home.next.quizAgain': 'क्विज़ फिर से दें',
  'home.order.note': 'चरण क्रम से खुलते हैं।',
  'home.firstVisit.title': 'आपकी प्रोफ़ाइल तैयार है।',
  'home.firstVisit.body': 'हर सुझाव पूरा करने पर आपकी प्रगति सहेज ली जाती है, इसलिए आप रुककर बाद में लौट सकते हैं।',
  'home.locked.notice': 'पहले {stage} पूरा करें।',
  'home.locked.noticeGeneral': 'पहले इससे पिछला चरण पूरा करें।',
  'home.fold.done': 'पूरे हुए चरण ({total} में से {done})',
  'home.fold.next': 'आपका अगला चरण',
  'home.fold.coming': 'आगे आने वाले ({count})',
  'home.fold.showAll': 'आगे के सभी {count} दिखाएँ',
  'home.fold.showFewer': 'कम दिखाएँ',
  'home.parts.one': '1 भाग',
  'home.parts.many': '{count} भाग',
  'home.minutes': '{minutes} मिनट',
  'home.loading': 'आपके चरण लोड हो रहे हैं',
  'home.error.title': 'हम आपके चरण लोड नहीं कर सके',
  'home.error.body': 'इसमें आपकी कोई गलती नहीं है। कृपया फिर से कोशिश करें।',
  'home.error.retry': 'फिर कोशिश करें',
  'home.empty': 'अभी दिखाने के लिए कोई चरण नहीं है।',
  'guide.subtitle': 'गाइड और ट्रांसक्रिप्ट',
  'guide.sound.on': 'आवाज़ चालू',
  'guide.sound.off': 'आवाज़ बंद',
  'guide.open': 'गाइड और ट्रांसक्रिप्ट खोलें',
  'guide.close': 'गाइड और ट्रांसक्रिप्ट बंद करें',
  'guide.transcript': 'ट्रांसक्रिप्ट',
  'guide.ask': 'पूछें',
  'home.count.1': 'एक',
  'home.count.2': 'दो',
  'home.count.3': 'तीन',
  'home.count.4': 'चार',
  'home.count.5': 'पाँच',
  'home.count.6': 'छह',
  'home.count.7': 'सात',
  'home.count.8': 'आठ',
  'home.count.9': 'नौ',
  'home.count.10': 'दस',
};
