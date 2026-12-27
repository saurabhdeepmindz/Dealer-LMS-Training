/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/models/consent-notice.model.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-002-BE-09
 * @story US-CUS01-002
 * @contract API-AUTH-08
 * @slice 2  @action new  @kind model
 */
import { BaseModel } from '@libs/database';

export interface ConsentChoiceText {
  readonly key: 'learning-record' | 'messages' | 'improve-lessons';
  readonly required: boolean;
  readonly label: string;
  readonly text: string;
}

/** The columns of one row, as the table holds them. */
export interface ConsentNoticeRow {
  readonly id: string;
  readonly tenant_id: string;
  readonly language: string;
  readonly version: string;
  readonly summary: string;
  readonly choices: readonly ConsentChoiceText[];
  readonly never_kept_note: string;
  readonly full_text: string;
  readonly published_at: string;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const KEYS: readonly string[] = ['learning-record', 'messages', 'improve-lessons'];

/**
 * ConsentNotice: (model). One published consent notice of a tenant in one language and version.
 * In plain words: read only here; the text is kept as the tenant wrote it and is made plain text only when it is served
 * (NoticeTextCleaner). The learning record is the one required choice. Every read is tenant-scoped (BaseModel.forTenant).
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-002 | workflow none | frd FR-009.2 | contract API-AUTH-08 | subtask ST-CUS01-002-BE-09
 * @story    US-CUS01-002
 * @subtask  ST-CUS01-002-BE-09
 * @contract API-AUTH-08
 * @dependencies BaseModel (ST-PLT01-001-BE-10)
 */
export class ConsentNotice extends BaseModel {
  static readonly tableName = 'consent_notice';

  id!: string;
  language!: string;
  version!: string;
  summary!: string;
  choices!: readonly ConsentChoiceText[];
  never_kept_note!: string;
  full_text!: string;
  published_at!: string;

  /** Makes a notice from a row; refuses a row with a missing text, an unknown choice, no required learning record or a bad date. */
  static from(row: ConsentNoticeRow): ConsentNotice {
    for (const f of ['id', 'tenant_id', 'language', 'version', 'summary', 'never_kept_note', 'full_text'] as const) {
      if (!text(row?.[f])) throw new Error(`ConsentNotice: ${f} is missing or invalid`);
    }
    if (!Array.isArray(row.choices) || row.choices.length === 0) throw new Error('ConsentNotice: the choices are missing');
    for (const c of row.choices) {
      if (!KEYS.includes(c?.key) || typeof c.required !== 'boolean' || !text(c.label) || !text(c.text)) throw new Error('ConsentNotice: a choice is not valid');
    }
    const learning = row.choices.filter((c) => c.key === 'learning-record');
    if (learning.length !== 1 || !learning[0]!.required) throw new Error('ConsentNotice: the learning record must be one required choice');
    if (row.choices.some((c) => c.key !== 'learning-record' && c.required)) throw new Error('ConsentNotice: only the learning record is required');
    if (Number.isNaN(Date.parse(row.published_at))) throw new Error('ConsentNotice: the published_at date is not valid');
    return Object.assign(new ConsentNotice(), { ...row, choices: row.choices.map((c) => ({ ...c })) });
  }
}
