// Avatar window messages (sample wording). The tenant edits them in Programme settings (WF-34), one per language.
window.AV_MSGS = [
  {k: 'guard', when: 'A typed or spoken question outside road safety and the vehicle', en: 'I can only help with road safety and your vehicle. Please ask me something about riding safely.', hi: 'मैं केवल सड़क सुरक्षा और आपके वाहन में मदद कर सकता हूँ। कृपया सुरक्षित सवारी के बारे में पूछें।'},
  {k: 'guardRepeat', when: 'Two outside questions in a row; shows examples', en: 'I can help with questions like these: "Which helmet should I buy?", "How do I check my brakes?" or "How often should I check tyre pressure?"', hi: 'मैं ऐसे सवालों में मदद कर सकता हूँ: "कौन सा हेलमेट लूँ?", "ब्रेक कैसे जाँचूँ?" या "टायर का दबाव कितनी बार जाँचूँ?"'},
  {k: 'price', when: 'A question about price, finance or offers', en: 'For price and finance, please ask the salesperson at the showroom. Road safety does not depend on buying anything.', hi: 'कीमत और फाइनेंस के लिए कृपया शोरूम में सेल्सपर्सन से पूछें। सड़क सुरक्षा कुछ खरीदने पर निर्भर नहीं करती।'},
  {k: 'person', when: 'A complaint, payment, refund or certificate problem', en: 'This needs a person to help. Please speak to your dealer or contact support. I can help with road safety questions.', hi: 'इसके लिए किसी व्यक्ति की मदद चाहिए। कृपया अपने डीलर से बात करें या सहायता से संपर्क करें। मैं सड़क सुरक्षा के सवालों में मदद कर सकता हूँ।'},
  {k: 'abuse', when: 'Rude or unsafe wording (the words are not repeated)', en: 'Let us keep this friendly. I am happy to help with road safety.', hi: 'आइए बातचीत को सभ्य रखें। मैं सड़क सुरक्षा में खुशी से मदद करूँगा।'},
  {k: 'abuseRepeat', when: 'Rude wording again and again in one session', en: 'Let us get back to road safety. Here are some questions you can tap.', hi: 'चलिए सड़क सुरक्षा पर लौटते हैं। ये कुछ सवाल हैं जिन्हें आप छू सकते हैं।'},
  {k: 'silent', when: 'The microphone heard nothing, or the text box was empty', en: 'I did not hear anything. Tap the microphone and ask again, or type your question.', hi: 'मुझे कुछ सुनाई नहीं दिया। माइक्रोफ़ोन दबाकर फिर पूछें, या अपना सवाल लिखें।'},
  {k: 'unclear', when: 'Speech was heard but not clear', en: 'Sorry, I could not hear that clearly. Please say it again, or type your question.', hi: 'क्षमा करें, मैं साफ़ नहीं सुन पाया। कृपया फिर से बोलें, या अपना सवाल लिखें।'},
  {k: 'lang', when: 'Another language, or text that cannot be read', en: 'I could not understand that. Please try again in English or Hindi.', hi: 'मैं इसे समझ नहीं पाया। कृपया अंग्रेज़ी या हिंदी में फिर से कोशिश करें।'},
  {k: 'tooLongText', when: 'A typed question longer than the limit', en: 'Please keep your question short.', hi: 'कृपया अपना सवाल छोटा रखें।'},
  {k: 'tooLongVoice', when: 'A spoken question longer than the limit', en: 'That was a long question. Please keep it short and ask again.', hi: 'यह सवाल लंबा था। कृपया छोटा रखकर फिर पूछें।'},
  {k: 'micBlocked', when: 'The browser blocks the microphone', en: 'I cannot hear you because the microphone is blocked. Please allow it in your browser, or type your question.', hi: 'माइक्रोफ़ोन बंद होने के कारण मैं सुन नहीं पा रहा। कृपया ब्राउज़र में अनुमति दें, या अपना सवाल लिखें।'},
  {k: 'noMic', when: 'No microphone on the device', en: 'I cannot use a microphone on this device. You can type your question instead.', hi: 'इस डिवाइस पर माइक्रोफ़ोन नहीं है। आप अपना सवाल लिख सकते हैं।'},
  {k: 'tooSlow', when: 'No answer after the longest waiting time', en: 'Sorry, this is taking too long. Please try again.', hi: 'क्षमा करें, इसमें बहुत समय लग रहा है। कृपया फिर कोशिश करें।'}];
window.avMsg = function (k, lang) {
  const d = window.AV_MSGS.find(m => m.k === k) || {en: '', hi: ''};
  const o = ((wfStoreGet('programme', {}) || {}).msgs || {})[k] || {};
  const l = lang || 'en';
  return o[l] || d[l];
};
window.avSet = function (key, dflt) { const p = wfStoreGet('programme', {}) || {}; const v = Number(p[key]); return Number.isFinite(v) && v > 0 ? v : dflt; };
