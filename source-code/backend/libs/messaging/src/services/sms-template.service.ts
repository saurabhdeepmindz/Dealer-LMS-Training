/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/messaging/src/services/sms-template.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-011-BE-04
 * @story US-CUS01-011
 * @contract none
 * @slice 11  @action new  @kind service
 */
export type SmsLanguage = 'en' | 'hi';

export interface SmsRenderInput {
  readonly language?: string;
  readonly programmeName: string;
  readonly code: string;
  readonly lifeMinutes: number;
}

/** The texts, kept as data (wording suggested, point P-10 of the LLD; the provider may need each text registered before use). */
const TEMPLATES: Readonly<Record<SmsLanguage, string>> = Object.freeze({
  en: '{programme}: your code is {code}. It works for {minutes} minutes. Do not share it with anyone.',
  hi: '{programme}: आपका कोड {code} है। यह {minutes} मिनट तक चलेगा। इसे किसी को न बताएं।',
});

const PROGRAMME = /^[^\p{Cc}\p{Cf}<>{}]{1,60}$/u;
const CODE = /^[0-9]{4,8}$/;

/**
 * SmsTemplate: render. The text of the one-time code message.
 * In plain words: picks the text for the language (English or Hindi; any other or missing language gets English), fills in the
 * programme name, the code and the life of the code in minutes, and returns the plain text. The inputs are checked first (a code of
 * 4 to 8 digits, a plain programme name, a whole number of minutes from 1 to 60) so nothing but those three values can reach the text.
 * It does not log anything: the code never goes to a log.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-011 | workflow none | frd FR-009.2 | contract none | subtask ST-CUS01-011-BE-04
 * @story    US-CUS01-011
 * @subtask  ST-CUS01-011-BE-04
 * @contract none
 * @dependencies none
 */
export class SmsTemplate {
  render(input: SmsRenderInput): string {
    if (typeof input?.code !== 'string' || !CODE.test(input.code)) throw new Error('SmsTemplate.render: the code must be 4 to 8 digits');
    if (typeof input.programmeName !== 'string' || !PROGRAMME.test(input.programmeName.trim()) || /[\p{Cc}\p{Cf}]/u.test(input.programmeName)) throw new Error('SmsTemplate.render: the programme name must be plain text of 1 to 60 characters');
    if (!Number.isInteger(input.lifeMinutes) || input.lifeMinutes < 1 || input.lifeMinutes > 60) throw new Error('SmsTemplate.render: the life must be a whole number of minutes from 1 to 60');
    const template = TEMPLATES[input.language === 'hi' ? 'hi' : 'en'];
    const values: Record<string, string> = { programme: input.programmeName.trim(), code: input.code, minutes: String(input.lifeMinutes) };
    return template.replace(/\{(programme|code|minutes)\}/g, (_m, key: string) => values[key] as string);
  }
}
