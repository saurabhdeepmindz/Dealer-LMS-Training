/**
 * @file    sensitive-fields.constant.ts
 * @module  Common
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/constants/sensitive-fields.constant.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-011-BE-01
 * @story   US-PLT01-011
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SensitiveFieldList: (constant). Nothing sensitive in answers and logs, no failure detail. In plain words: Add a field name when an epic introduces a sensitive field.
 */

import { CustomerSensitiveFields } from './sensitive-field-list.js';

/**
 * SensitiveFieldList: names of fields that never appear in a response or a log line unmasked.
 * In plain words: Add a field name when an epic introduces a sensitive field.
 * Names are lower case letters only; a caller lower-cases a field name and removes "_" and "-" before the lookup.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-011 | workflow none | frd FR-009.1, FR-009.3 | contract none | subtask ST-PLT01-011-BE-01
 * @story    US-PLT01-011
 * @subtask  ST-PLT01-011-BE-01
 * @contract none
 * @ac       AC-US-PLT01-011-01
 * @owasp    A09 AC-SEC-PLT-10
 * @dependencies none (framework only)
 */
export const SensitiveFieldList: readonly string[] = Object.freeze([
  // credentials
  'password',
  'newpassword',
  'oldpassword',
  'passwordhash',
  'otp',
  'onetimecode',
  // tokens and keys
  'token',
  'accesstoken',
  'refreshtoken',
  'sessiontoken',
  'secret',
  'signingsecret',
  'apikey',
  'privatekey',
  'authorization',
  'cookie',
  'setcookie',
  // personal values
  'mobilenumber',
  'phone',
  // names added by EPIC-CUS-01 (sensitive-field-list.ts)
  ...CustomerSensitiveFields,
]);
