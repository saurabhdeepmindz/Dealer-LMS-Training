/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/assistant/src/constants/standard-wording.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-006-BE-05
 * @story US-CUS04-006
 * @contract none
 * @slice 6  @action new  @kind service
 */

export const MESSAGE_KEYS = [
  'think',
  'still',
  'slow',
  'apologise',
  'try_again',
  'outside',
  'rude',
  'empty',
  'unclear',
  'language',
  'too_long_typed',
  'too_long_spoken',
  'mic_blocked',
  'mic_missing',
  'voice_over',
  'no_connection',
  'approved_only',
  'person_needed',
] as const;

export type MessageKey = (typeof MESSAGE_KEYS)[number];

export interface WaitSeconds {
  readonly think: number;
  readonly still: number;
  readonly slow: number;
  readonly apologise: number;
}

/**
 * Class RTM: ST-CUS04-006-BE-05 | US-CUS04-006 | none | criteria none of its own (platform controls apply)
 * @class StandardWording
 * In plain words: Does one job of the story: platform gives the tenant's waiting, refusal and error messages in each language.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StandardWording {
  /** The waiting times of the platform, in seconds (suggested; a tenant may set its own). */
  static readonly WAIT_SECONDS: WaitSeconds = Object.freeze({ think: 3, still: 8, slow: 15, apologise: 30 });

  /** The wording of the mock-up HF-CUS-10; the Hindi is to be checked by a native speaker. */
  static readonly MESSAGES: Readonly<Record<MessageKey, { readonly en: string; readonly hi: string }>> = Object.freeze({
    think: { en: 'Let me think about that.', hi: 'मुझे इस पर सोचने दीजिए।' },
    still: { en: 'Still working on it. Thank you for waiting.', hi: 'अभी काम चल रहा है। इंतज़ार के लिए धन्यवाद।' },
    slow: { en: 'This is taking longer than usual. You can read the answer as text while the video loads.', hi: 'इसमें सामान्य से अधिक समय लग रहा है। वीडियो लोड होने तक आप उत्तर पढ़ सकते हैं।' },
    apologise: { en: 'Sorry, this is taking too long. Please try again.', hi: 'क्षमा कीजिए, बहुत समय लग रहा है। कृपया दोबारा कोशिश करें।' },
    try_again: { en: 'Sorry, something went wrong. Please try again.', hi: 'क्षमा कीजिए, कुछ गड़बड़ हो गई। कृपया दोबारा कोशिश करें।' },
    outside: { en: 'I can only help with road safety and your vehicle. Please ask me something about riding safely.', hi: 'मैं केवल सड़क सुरक्षा और आपके वाहन के बारे में मदद कर सकती हूँ। कृपया सुरक्षित सवारी के बारे में पूछिए।' },
    rude: { en: 'Let us get back to road safety.', hi: 'आइए सड़क सुरक्षा पर लौटें।' },
    empty: { en: 'I did not hear anything. Tap the microphone and ask again, or type your question.', hi: 'मुझे कुछ सुनाई नहीं दिया। माइक्रोफ़ोन दबाकर फिर पूछिए, या अपना सवाल लिखिए।' },
    unclear: { en: 'Sorry, I could not hear that clearly. Please say it again, or type your question.', hi: 'क्षमा कीजिए, मैं साफ़ नहीं सुन सकी। कृपया फिर बोलिए, या अपना सवाल लिखिए।' },
    language: { en: 'I could not understand that. Please try again in English or Hindi.', hi: 'मैं यह समझ नहीं सकी। कृपया अंग्रेज़ी या हिंदी में फिर कोशिश करें।' },
    too_long_typed: { en: 'Please keep your question short.', hi: 'कृपया अपना सवाल छोटा रखें।' },
    too_long_spoken: { en: 'That was a long question. Please keep it short and ask again.', hi: 'सवाल लंबा था। कृपया उसे छोटा करके फिर पूछिए।' },
    mic_blocked: { en: 'I cannot hear you because the microphone is blocked. Please allow it in your browser, or type your question.', hi: 'माइक्रोफ़ोन बंद होने से मैं आपको सुन नहीं सकती। कृपया ब्राउज़र में अनुमति दें, या अपना सवाल लिखिए।' },
    mic_missing: { en: 'I cannot use a microphone on this device. You can type your question instead.', hi: 'इस डिवाइस पर मैं माइक्रोफ़ोन का उपयोग नहीं कर सकती। आप अपना सवाल लिख सकते हैं।' },
    voice_over: { en: 'The voice time is over. You can type your question instead.', hi: 'आवाज़ का समय पूरा हो गया है। आप अपना सवाल लिख सकते हैं।' },
    no_connection: { en: 'I cannot reach the internet. Your question is saved. Please check your connection and try again.', hi: 'इंटरनेट से संपर्क नहीं हो पा रहा है। आपका सवाल सुरक्षित है। कृपया कनेक्शन जाँचकर फिर कोशिश करें।' },
    approved_only: { en: 'I can answer only from approved answers now.', hi: 'अभी मैं केवल स्वीकृत उत्तरों से ही जवाब दे सकती हूँ।' },
    person_needed: { en: 'This needs a person to help. Please speak to your dealer or contact support. I can help with road safety questions.', hi: 'इसमें किसी व्यक्ति की मदद चाहिए। कृपया अपने डीलर या सहायता से संपर्क करें। मैं सड़क सुरक्षा के सवालों में मदद कर सकती हूँ।' },
  });
}
