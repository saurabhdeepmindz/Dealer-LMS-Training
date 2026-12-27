/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/customer-api/src/transformer/consent-notice.transformer.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-002-BE-04
 * @story US-CUS01-002
 * @contract API-AUTH-08
 * @slice 2  @action new  @kind transformer
 */
import { ResponseMapper } from '@libs/core';

/** What the transformer reads: the notice as the consent service returns it (the same shape as NoticeView of the identity library). */
export interface NoticeView {
  readonly noticeVersion: string;
  readonly language: string;
  readonly summary: string;
  readonly choices: ReadonlyArray<{ readonly key: string; readonly required: boolean; readonly label: string; readonly text: string }>;
  readonly neverKept: string;
  readonly fullText: string;
}

export interface ConsentNoticeResponse {
  readonly data: {
    readonly noticeVersion: string;
    readonly language: string;
    readonly summary: string;
    readonly choices: ReadonlyArray<Record<string, unknown>>;
    readonly neverKept: string;
    readonly fullText: string;
  };
}

const CHOICE_FIELDS = ['key', 'required', 'label', 'text'] as const;

/**
 * ConsentNoticeTransformer: toResponse. The answer of API-AUTH-08.
 * In plain words: returns only what the contract answers (version, language, summary, the choices with the learning record marked
 * needed, the never-kept note and the full text). The text is already plain text (NoticeTextCleaner); every choice goes through
 * ResponseMapper, so no secret or personal field comes out.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-002 | workflow none | frd FR-009.2 | contract API-AUTH-08 | subtask ST-CUS01-002-BE-04
 * @story    US-CUS01-002
 * @subtask  ST-CUS01-002-BE-04
 * @contract API-AUTH-08
 * @dependencies ResponseMapper.map (ST-PLT01-011-BE-04)
 */
export class ConsentNoticeTransformer {
  constructor(private readonly mapper: Pick<ResponseMapper, 'map'> = new ResponseMapper()) {}

  toResponse(view: NoticeView): ConsentNoticeResponse {
    return {
      data: {
        noticeVersion: view.noticeVersion,
        language: view.language,
        summary: view.summary,
        choices: view.choices.map((c) => this.mapper.map({ ...c } as Record<string, unknown>, CHOICE_FIELDS)),
        neverKept: view.neverKept,
        fullText: view.fullText,
      },
    };
  }
}
