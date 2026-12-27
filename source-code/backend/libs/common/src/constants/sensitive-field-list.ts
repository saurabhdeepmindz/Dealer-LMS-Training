/**
 * CustomerSensitiveFields: the names this epic adds to the platform list of field names that must never appear in a log, an error
 * body, an audit entry or an answer. Lower-case, letters only, so a lookup by the lower-cased name is enough.
 * In plain words: `mobile` (the customer's number), `registrationid` and `handle` (the signed registration handle) and
 * `dealertoken` (the signed value of the QR address). The platform constant (sensitive-fields.constant.ts) joins this list to its
 * own, and LogMasker and ResponseMapper read the joined list. Two names the card lists are NOT added, on purpose: `name`, because
 * the platform test TC-PLT01-011-S01 requires a plain name to stay visible in answers and masked logs (the customer name is kept
 * out of logs, audit entries and error bodies by never being passed to them, and is stored only encrypted); and `code`, because
 * `code` is also the key of every standard error body, which the masker would then hide. The one-time code is hidden under the
 * names `otp` and `onetimecode`, already on the list. Both are logged in DECISIONS-LOG for the owner.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-003 | workflow none | frd FR-009.2 | contract API-AUTH-01 | subtask ST-CUS01-003-BE-13
 * @story    US-CUS01-003
 * @subtask  ST-CUS01-003-BE-13
 * @contract API-AUTH-01
 * @dependencies LogMasker (ST-PLT01-011-BE-02); ResponseMapper (ST-PLT01-011-BE-04)
 */
// 'reactiontime' and 'childname' are added by EPIC-CUS-03 (ST-CUS03-007-BE-01): no reaction time and no child's name may reach a log or an answer.
export const CustomerSensitiveFields: readonly string[] = Object.freeze(['mobile', 'registrationid', 'handle', 'dealertoken', 'reactiontime', 'childname']);
