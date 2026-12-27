/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/resources/hi/states.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-010-FE-05
 * @story US-CUS02-010
 * @contract none
 * @slice 10  @action new  @kind resource
 * @hf HF-CUS-23-error-offline-empty-and-slow-network-sta.html  (states: main, each-card-is-a-state-of-a-real-screen)
 */
/**
 * Class RTM: ST-CUS02-010-FE-05 | US-CUS02-010 | none | criteria none of its own (platform controls apply)
 * @class StatesTextHi
 * In plain words: The Hindi text of the state cards, the review page and the session-ended page.
 * @dependencies none beyond the platform base
 */
export const statesTextHi: Readonly<Record<string, string>> = {
  'states.offline.title': 'आप ऑफ़लाइन हैं',
  'states.offline.body': 'हम इंटरनेट तक नहीं पहुँच पा रहे। आपके जवाब सुरक्षित हैं और ऑनलाइन होते ही भेज दिए जाएँगे।',
  'states.offline.action': 'फिर से कोशिश करें',
  'states.server.title': 'हमारी तरफ़ कुछ गड़बड़ हो गई',
  'states.server.body': 'यह आपकी गलती नहीं है। कृपया थोड़ी देर में फिर कोशिश करें।',
  'states.server.action': 'फिर से कोशिश करें',
  'states.empty.title': 'यहाँ अभी कुछ नहीं है',
  'states.empty.body': 'जागरूकता चरण पूरा करें, आपके पहले नतीजे यहाँ दिखेंगे।',
  'states.empty.action': 'पाठों पर जाएँ',
  'states.slow.title': 'इसमें रोज़ से ज़्यादा समय लग रहा है',
  'states.slow.body': 'आपका कनेक्शन धीमा लग रहा है। हम अब भी कोशिश कर रहे हैं।',
  'states.slow.action': 'इंतज़ार करें',
  'states.codeFailed.title': 'हम कोड नहीं भेज पाए',
  'states.codeFailed.body': 'अपना मोबाइल नंबर जाँचें और फिर कोशिश करें। आप डीलर से भी मदद माँग सकते हैं।',
  'states.codeFailed.action': 'मेरा नंबर जाँचें',
  'states.blocked.title': 'माइक्रोफ़ोन या कैमरा बंद है',
  'states.blocked.body': 'सहायक से बोलने के लिए अपने फ़ोन की सेटिंग में माइक्रोफ़ोन की अनुमति दें। आप अपना सवाल टाइप भी कर सकते हैं।',
  'states.blocked.action': 'टाइप करें',
  'states.review.title': 'ग्राहक को दिखने वाले संदेश',
  'states.review.sub': 'हर स्थिति के लिए एक कार्ड।',
  'states.review.mapSub': 'हर कार्ड किसी असली स्क्रीन की एक स्थिति है। उस स्थिति को खोलने के लिए पंक्ति पर टैप करें।',
  'states.review.note': 'जहाँ असली स्क्रीन की अपनी कोई स्थिति अभी नहीं है, वहाँ पंक्ति वह स्क्रीन खोलती है जहाँ यह संदेश दिखेगा।',
  'states.review.shownOn': 'यहाँ दिखता है: {screen}',
  'states.ended.title': 'आपका सत्र समाप्त हो गया है',
  'states.ended.thanks': 'धन्यवाद, {name}। आपकी प्रगति सुरक्षित है। आपकी जानकारी अब इस स्क्रीन पर नहीं दिखती।',
  'states.ended.thanksNoName': 'धन्यवाद। आपकी प्रगति सुरक्षित है। आपकी जानकारी अब इस स्क्रीन पर नहीं दिखती।',
  'states.ended.kioskReturn': '{seconds} सेकंड में शुरुआत पर लौट रहे हैं',
  'states.ended.phoneLine': 'आप कभी भी वापस आ सकते हैं। अपना मोबाइल नंबर डालें और जहाँ छोड़ा था वहीं से आगे बढ़ें।',
  'states.ended.startAgain': 'फिर से शुरू करें',
  'error.network': 'हम इंटरनेट तक नहीं पहुँच पा रहे। कृपया अपना सिग्नल जाँचें और फिर कोशिश करें।',
  'error.server': 'हमारी तरफ़ कुछ गड़बड़ हो गई। यह आपकी गलती नहीं है। कृपया थोड़ी देर में फिर कोशिश करें।',
  'error.validation': 'कुछ जानकारी सही नहीं है। कृपया जाँचें और फिर कोशिश करें।',
  'error.notFound': 'हमें यह नहीं मिला। कृपया वापस जाकर फिर कोशिश करें।',
  'error.rateLimited': 'बहुत ज़्यादा कोशिशें हो गईं। कृपया थोड़ा रुकें और फिर कोशिश करें।',
  'error.session': 'आपका सत्र समाप्त हो गया है। कृपया फिर से शुरू करें।',
  'error.forbidden': 'आप यहाँ यह नहीं कर सकते।',
  'error.unknown': 'कुछ गड़बड़ हो गई। कृपया फिर कोशिश करें।',
  'error.codeFailed': 'हम टेक्स्ट संदेश नहीं भेज पाए। नंबर और अपना सिग्नल जाँचें, फिर कोशिश करें।',
};
