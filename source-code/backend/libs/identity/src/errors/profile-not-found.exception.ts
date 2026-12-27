/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/errors/profile-not-found.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-006-BE-05
 * @story US-CUS01-006
 * @contract API-AUTH-10
 * @slice 6  @action new  @kind exception
 */

import { BaseException } from '@libs/common';

/**
 * ProfileNotFoundException: standard refusal 404 with code PROFILE_NOT_FOUND. A named refusal; the fixed message holds no name, number or code value.
 * In plain words: The profile of the signed-in customer was not found.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-006 | workflow none | frd FR-011.1 | contract API-AUTH-10 | subtask ST-CUS01-006-BE-05
 * @story    US-CUS01-006
 * @subtask  ST-CUS01-006-BE-05
 * @contract API-AUTH-10
 * @dependencies none (framework only)
 */
export class ProfileNotFoundException extends BaseException {
  static readonly CODE = 'PROFILE_NOT_FOUND';
  static readonly MESSAGE = 'The profile was not found.';

  constructor(cause?: unknown) {
    super(ProfileNotFoundException.CODE, ProfileNotFoundException.MESSAGE, 404, [], cause);
  }
}
