/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/resources/hi/states.ts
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
 * @class MenuTextHi
 * In plain words: The Hindi text of the menu and the exit question. A name, a number or a percent is passed in, never joined by the screen.
 * @dependencies none beyond the platform base
 */
export const menuTextHi: Readonly<Record<string, string>> = {
  'menu.title': 'मेनू',
  'menu.assistant': 'नमस्ते {name}। भाषा बदलें, अपनी प्रगति देखें या अभी के लिए समाप्त करें।',
  'menu.assistantNoName': 'भाषा बदलें, अपनी प्रगति देखें या अभी के लिए समाप्त करें।',
  'menu.language': 'भाषा',
  'menu.langEn': 'English',
  'menu.langHi': 'हिन्दी',
  'menu.progress.title': 'मेरी प्रगति',
  'menu.progress.sub': 'चरण {started} / {total} शुरू, {done} पाठ पूरा',
  'menu.progress.subMany': 'चरण {started} / {total} शुरू, {done} पाठ पूरे',
  'menu.progress.none': 'अभी कुछ शुरू नहीं हुआ। शुरू करने के लिए पाठ खोलें।',
  'menu.progress.loading': 'लोड हो रहा है',
  'menu.progress.error': 'आपकी प्रगति लोड नहीं हो सकी। फिर कोशिश करने के लिए इसे खोलें।',
  'menu.cert.title': 'मेरा प्रमाणपत्र',
  'menu.cert.notYet': 'अभी तक नहीं मिला',
  'menu.cert.earned': 'सुरक्षा के लिए तैयार प्रमाणपत्र',
  'menu.exit.title': 'सत्र समाप्त करें',
  'menu.exit.sub': 'अभी के लिए समाप्त करें',
  'menu.exit.confirmTitle': 'सत्र समाप्त करें?',
  'menu.exit.confirmBody': 'आपकी प्रगति सहेजी गई है। वापस आने के लिए आपको अपना मोबाइल नंबर फिर से डालना होगा।',
  'menu.exit.stay': 'यहीं रहें',
  'menu.exit.confirm': 'सत्र समाप्त करें',
  'menu.exit.close': 'बंद करें',
};
