/**
 * @file    config-invalid.exception.ts
 * @module  Core
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/errors/config-invalid.exception.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-014-BE-06
 * @story   US-PLT01-014
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * ConfigInvalidException: (start refused). Secure settings, transport, encryption, least rights. In plain words: Helps the platform keep this promise: Given a service or command-line tool started with a required setting missing or invalid, when it starts, then it refuses to start and names the setting ...
 */

import { BaseException } from '@libs/common';

/** A setting name is plain capital letters, digits and underscores; anything else is not repeated. */
const SETTING_NAME = /^[A-Z][A-Z0-9_]{0,63}$/;

/**
 * ConfigInvalidException: (start refused). Secure settings, transport, encryption, least rights.
 * In plain words: a service or tool that starts with a required setting missing or invalid stops and says which
 * setting (never its value). The cause is kept for the log and never reaches the body.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-014 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-014-BE-06
 * @story    US-PLT01-014
 * @subtask  ST-PLT01-014-BE-06
 * @contract none
 * @ac       AC-US-PLT01-014-06
 * @dependencies BaseException
 */
export class ConfigInvalidException extends BaseException {
  static readonly CODE = 'CONFIG_INVALID';

  /** The name of the setting that is missing or invalid (`UNKNOWN` when the name given is not a plain name). */
  readonly setting: string;

  constructor(setting: string, kind: 'missing' | 'invalid', cause?: unknown) {
    const name = SETTING_NAME.test(setting) ? setting : 'UNKNOWN';
    super(
      ConfigInvalidException.CODE,
      `The setting ${name} is ${kind}.`,
      500,
      [{ field: name, message: kind }],
      cause,
    );
    this.setting = name;
  }
}
