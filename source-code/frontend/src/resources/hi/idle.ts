/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/resources/hi/states.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-008-FE-02
 * @story US-CUS02-008
 * @contract none
 * @slice 8  @action new  @kind resource
 * @hf HF-CUS-21-are-you-still-there.html  (states: main, counter-in-the-last-5-seconds-red, hindi-text)
 */
/**
 * Class RTM: ST-CUS02-008-FE-02 | US-CUS02-008 | none | criteria none of its own (platform controls apply)
 * @class IdleTextHi
 * In plain words: The Hindi text of the quiet-time notice (Are you still there?).
 * @dependencies none beyond the platform base
 */
export const idleTextHi: Readonly<Record<string, string>> = {
  'idle.title': 'क्या आप वहाँ हैं?',
  'idle.body': 'आपके विवरण सुरक्षित रखने के लिए यह सत्र जल्द ही समाप्त हो जाएगा।',
  'idle.seconds': ' सेकंड',
  'idle.stay': 'मैं यहीं हूँ',
  'idle.exit': 'सत्र समाप्त करें',
  'idle.announce': '{seconds} सेकंड बचे हैं',
};
