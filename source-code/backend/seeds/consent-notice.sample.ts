/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/seeds/consent-notice.sample.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-002-BE-15
 * @story US-CUS01-002
 * @contract TBD-CUS01-01
 * @slice 2  @action new  @kind seed
 */
import type { SqlRunner } from '@libs/database';

/** The sample wording (suggested; the tenant gives its own wording as data later, not in code). */
const SAMPLE = {
  en: {
    summary: 'We keep a record of your learning so that you can continue where you stopped. You choose the other two.',
    never: 'We keep nothing about children, no Aadhaar number and no face or voice recordings.',
    full: 'This is the sample consent text. The programme keeps your name, your mobile number and your learning record. You can withdraw messages and improving the lessons at any time.',
    choices: [
      { key: 'learning-record', required: true, label: 'Learning record', text: 'Needed to show your progress and your certificate.' },
      { key: 'messages', required: false, label: 'Messages', text: 'Reminders and the follow-up question by text message.' },
      { key: 'improve-lessons', required: false, label: 'Improve the lessons', text: 'Use your answers, without your name, to improve the lessons.' },
    ],
  },
  hi: {
    summary: 'Hum aapka seekhne ka record rakhte hain taaki aap wahin se aage badh sakein. Baaki do vikalp aap chunte hain.',
    never: 'Hum bachchon ke baare mein kuch nahin rakhte, koi Aadhaar number nahin, aur koi chehre ya awaaz ki recording nahin.',
    full: 'Yeh namuna sahmati paath hai. Karyakram aapka naam, mobile number aur seekhne ka record rakhta hai. Aap kabhi bhi sandesh aur path sudhaar ki sahmati waapas le sakte hain.',
    choices: [
      { key: 'learning-record', required: true, label: 'Seekhne ka record', text: 'Aapki pragati aur praman patra dikhane ke liye zaroori.' },
      { key: 'messages', required: false, label: 'Sandesh', text: 'Yaad dilane wale aur baad ke sawaal text sandesh se.' },
      { key: 'improve-lessons', required: false, label: 'Path sudhaar', text: 'Aapke jawab, bina naam ke, paath behtar karne mein.' },
    ],
  },
} as const;

export const SAMPLE_NOTICE_VERSION = 'sample-1';

/**
 * ConsentNoticeSeed: seed. Loads the sample consent notice in English and Hindi for one tenant.
 * In plain words: inserts one consent_notice row per language with the version, the summary, the three choices, the never-kept note
 * and the full text. Running it twice gives the same rows (the unique key tenant, language and version makes the second run do
 * nothing). Every value is a binding. It is for the test database and a first tenant only; it holds no real person's data.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-002 | workflow none | frd FR-009.2 | contract TBD-CUS01-01 | subtask ST-CUS01-002-BE-15
 * @story    US-CUS01-002
 * @subtask  ST-CUS01-002-BE-15
 * @contract TBD-CUS01-01
 * @dependencies none
 */
export class ConsentNoticeSeed {
  constructor(private readonly newId: () => string, private readonly now: () => number) {}

  async seed(db: SqlRunner, tenantId: string): Promise<number> {
    if (typeof tenantId !== 'string' || tenantId.trim() === '') throw new Error('ConsentNoticeSeed: give the tenant');
    let inserted = 0;
    for (const [language, s] of Object.entries(SAMPLE)) {
      const res = await db.query(
        'INSERT INTO consent_notice (id, tenant_id, language, version, summary, choices, never_kept_note, full_text, published_at) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) ON CONFLICT (tenant_id, language, version) DO NOTHING',
        [this.newId(), tenantId, language, SAMPLE_NOTICE_VERSION, s.summary, JSON.stringify(s.choices), s.never, s.full, new Date(this.now()).toISOString()],
      );
      inserted += res.rowCount ?? 0;
    }
    return inserted;
  }
}
