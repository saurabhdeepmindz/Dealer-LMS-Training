/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/resources/hi/auth.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-007-FE-10
 * @story US-CUS01-007
 * @contract none
 * @slice 7  @action new  @kind resource
 * @hf HF-CUS-01-welcome.html  (states: main, hindi-text, kiosk-with-a-dealer-name-from-the-qr)
 */

/**
 * Class RTM: ST-CUS01-007-FE-10 | US-CUS01-007 | none | criteria none of its own (platform controls apply)
 * @class AuthTextHi
 * In plain words: The screen text for one language.
 * @dependencies none beyond the platform base
 */
export const authTextHi: Readonly<Record<string, string>> = {
  'auth.common.back': 'वापस',
  'auth.common.menu': 'मेनू',
  'auth.common.language': 'भाषा',
  'auth.common.langEn': 'EN',
  'auth.common.langHi': 'हिं',
  'auth.common.loading': 'लोड हो रहा है...',
  'auth.common.tryAgain': 'फिर से कोशिश करें',
  'auth.welcome.title': '{programme} में आपका स्वागत है',
  'auth.welcome.sub': 'तीन छोटे चरणों में सड़क सुरक्षा सीखें और अपना Safety Ready प्रमाणपत्र पाएँ।',
  'auth.welcome.greeting': 'नमस्ते, मैं {assistant} हूँ। मैं कदम-दर-कदम आपका मार्गदर्शन करूँगा। सुरक्षित सवारी के बारे में आप मुझसे कुछ भी पूछ सकते हैं।',
  'auth.welcome.stage1': '1 जागरूकता',
  'auth.welcome.stage2': '2 शिक्षा',
  'auth.welcome.stage3': '3 मूल्यांकन',
  'auth.welcome.languageNote': 'भाषा: ऊपर के बटन से बदलें',
  'auth.welcome.start': 'शुरू करें',
  'auth.welcome.registered': 'मैं पहले से पंजीकृत हूँ',
  'auth.welcome.dealerKiosk': 'आप {dealer} पर हैं (कियोस्क के क्यूआर कोड से)। आपका प्रमाणपत्र कार्यक्रम के साथ रहता है, डीलर के साथ नहीं।',
  'auth.welcome.inactiveTitle': 'यह क्यूआर कोड इस्तेमाल नहीं हो सकता।',
  'auth.welcome.inactiveBody': 'कृपया डीलर से नया क्यूआर कोड माँगें।',
  'auth.welcome.loadFailed': 'हम यह स्क्रीन नहीं खोल पाए। अपना सिग्नल जाँचें और फिर कोशिश करें।',
  'auth.register.title': 'अपनी प्रोफ़ाइल बनाएँ',
  'auth.register.assistant': 'मुझे अपना नाम और मोबाइल नंबर बताएँ। यह जाँचने के लिए कि आप ही हैं, मैं एक कोड भेजूँगा।',
  'auth.register.dealerAt': 'आप {dealer} पर हैं (क्यूआर कोड से)',
  'auth.register.nameLabel': 'आपका नाम',
  'auth.register.namePlaceholder': 'जैसे राहुल वर्मा',
  'auth.register.nameError': 'कृपया अपना नाम लिखें।',
  'auth.register.mobileLabel': 'मोबाइल नंबर',
  'auth.register.mobilePrefix': '+91',
  'auth.register.mobilePlaceholder': '98XXXXXXXX',
  'auth.register.mobileError': '10 अंकों का मोबाइल नंबर लिखें।',
  'auth.register.agree': 'मैं सहमत हूँ कि कार्यक्रम का मालिक और उसका डीलर इस कार्यक्रम को चलाने और मेरा प्रमाणपत्र देने के लिए मेरी जानकारी रख सकते हैं।',
  'auth.register.readAgree': 'पढ़ें कि आप किससे सहमत हैं',
  'auth.register.agreeError': 'आगे बढ़ने के लिए कृपया सहमत हों।',
  'auth.register.consentNote': 'सहमति का पाठ कार्यक्रम के मालिक से आता है; हम एक छोटा सार और पूरे पाठ का लिंक दिखाते हैं।',
  'auth.register.send': 'कोड भेजें',
  'auth.register.sending': 'भेजा जा रहा है...',
  'auth.register.alreadyTitle': 'यह मोबाइल नंबर पहले से पंजीकृत है।',
  'auth.register.alreadyBody': 'इसके बजाय कोड से साइन इन करें। आपकी प्रगति सुरक्षित है।',
  'auth.register.signInCode': 'साइन इन के लिए मुझे कोड भेजें',
  'auth.register.otherNumber': 'दूसरा नंबर इस्तेमाल करें',
  'auth.register.smsTitle': 'हम टेक्स्ट संदेश नहीं भेज पाए।',
  'auth.register.smsBody': 'नंबर और अपना सिग्नल जाँचें। आप फिर कोशिश कर सकते हैं, या डीलर के सेल्सपर्सन से मदद माँग सकते हैं।',
  'auth.register.tryAgain': 'फिर से कोशिश करें',
  'auth.register.changeNumber': 'नंबर बदलें',
  'auth.register.waitTitle': 'इस नंबर के लिए बहुत ज़्यादा कोड माँगे गए।',
  'auth.register.waitBody': 'कृपया {minutes} मिनट रुकें और फिर कोशिश करें।',
  'auth.register.failed': 'हम आपका पंजीकरण नहीं कर पाए। कृपया फिर कोशिश करें।',
  'auth.consent.title': 'आप किससे सहमत हैं',
  'auth.consent.needed': 'कार्यक्रम के लिए ज़रूरी',
  'auth.consent.readFull': 'पूरा पाठ पढ़ें',
  'auth.consent.hideFull': 'पूरा पाठ छिपाएँ',
  'auth.consent.fullFailedTitle': 'पूरा पाठ लोड नहीं हुआ।',
  'auth.consent.fullFailedBody': 'अपना सिग्नल जाँचें और फिर कोशिश करें। ऊपर का छोटा सार अब भी लागू है।',
  'auth.consent.changeLater': 'आप ये विकल्प बाद में मेनू से बदल सकते हैं। एक ज़रूरी चुनाव और दो वैकल्पिक, हर एक का अपना टिक बॉक्स।',
  'auth.consent.back': 'पंजीकरण पर वापस',
  'auth.consent.tryAgain': 'फिर से कोशिश करें',
  'auth.consent.loadFailed': 'हम यह स्क्रीन लोड नहीं कर पाए। कृपया फिर कोशिश करें।',
  'auth.code.title': 'कोड लिखें',
  'auth.code.assistant': 'मैंने टेक्स्ट संदेश से 6 अंकों का कोड भेजा है। उसे यहाँ लिखें।',
  'auth.code.sentTo': 'कोड {mobile} पर भेजा गया।',
  'auth.code.changeNumber': 'नंबर बदलें',
  'auth.code.digit': 'अंक {n}',
  'auth.code.wrong': 'यह कोड सही नहीं है। कृपया फिर कोशिश करें।',
  'auth.code.triesLeft': 'बचे प्रयास: {n}',
  'auth.code.resend': 'कोड दोबारा भेजें',
  'auth.code.resendIn': '{seconds} सेकंड में कोड दोबारा भेजें',
  'auth.code.resendNote': '30 सेकंड बाद उपलब्ध। नए कोड की संख्या सीमित है।',
  'auth.code.verify': 'जाँचें',
  'auth.code.verifying': 'जाँच हो रही है...',
  'auth.code.expiredTitle': 'इस कोड की अवधि पूरी हो गई।',
  'auth.code.expiredBody': 'कोड 5 मिनट तक चलता है। नया कोड माँगें और उसे यहाँ लिखें।',
  'auth.code.newCode': 'नया कोड भेजें',
  'auth.code.lockedTitle': 'बहुत ज़्यादा गलत कोड।',
  'auth.code.lockedBody': '5 गलत प्रयासों के बाद हम आपके नंबर की सुरक्षा के लिए 15 मिनट रुकते हैं। {time} बाद फिर कोशिश करें, या डीलर के सेल्सपर्सन से मदद माँगें।',
  'auth.code.backToStart': 'शुरुआत पर वापस',
  'auth.code.rateLimited': 'इस नंबर के लिए बहुत ज़्यादा कोड माँगे गए। कृपया {minutes} मिनट रुकें और फिर कोशिश करें।',
  'auth.code.failed': 'हम कोड नहीं जाँच पाए। कृपया फिर कोशिश करें।',
  'auth.code.sendFailed': 'हम टेक्स्ट संदेश नहीं भेज पाए। नंबर और अपना सिग्नल जाँचें, फिर कोशिश करें।',
};
