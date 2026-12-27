/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/notice-text-cleaner.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-002-BE-07
 * @story US-CUS01-002
 * @contract API-AUTH-08
 * @slice 2  @action new  @kind service
 */
const BLOCKS = /<\s*(script|style|iframe|object|embed)\b[\s\S]*?<\s*\/\s*\1\s*>/gi;
const OPEN_BLOCKS = /<\s*(script|style|iframe|object|embed)\b[\s\S]*$/gi;
const COMMENTS = /<!--[\s\S]*?-->/g;
const TAGS = /<\/?[A-Za-z!?][^>]*>/g;
// Control characters except the line feed (the tab becomes a space below), and the invisible direction marks.
// eslint-disable-next-line no-control-regex
const CONTROL = /[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u2028\u2029\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g;
const MAX_ROUNDS = 8;

/**
 * NoticeTextCleaner: clean. New control A03, built here.
 * In plain words: takes one text field of a tenant's consent notice and returns plain text: script, style and similar blocks go with
 * their content, every other tag and comment goes, leftover angle brackets go, control characters go (a tab becomes a space), and the
 * line breaks that belong to the text stay. The original string is never returned, so a notice with markup or script is shown as text.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-002 | workflow none | frd FR-009.2 | contract API-AUTH-08 | subtask ST-CUS01-002-BE-07
 * @story    US-CUS01-002
 * @subtask  ST-CUS01-002-BE-07
 * @contract API-AUTH-08
 * @ac       AC-US-CUS01-002-11
 * @owasp A03 AC-SEC-CUS-03-06
 * @dependencies none (framework only)
 */
export class NoticeTextCleaner {
  clean(value: unknown): string {
    let text = typeof value === 'string' ? value : '';
    for (let round = 0; round < MAX_ROUNDS; round += 1) {
      const next = text.replace(COMMENTS, '').replace(BLOCKS, '').replace(OPEN_BLOCKS, '').replace(TAGS, '');
      if (next === text) break;
      text = next;
    }
    return text
      .replace(/\r\n?/g, '\n')
      .replace(/\t/g, ' ')
      .replace(CONTROL, '')
      .replace(/[<>]/g, '')
      .replace(/[ ]{2,}/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }
}
