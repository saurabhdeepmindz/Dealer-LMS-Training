/**
 * @file    consent-notice.sample.spec.ts
 * @module  Seeds
 * @story   US-CUS01-002
 * @subtask ST-CUS01-002-BE-15
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the sample rows load once and twice with the same result: one row per language, every value a binding, and the sample passes the notice model.
 */
import { describe, expect, it } from 'vitest';
import { ConsentNotice } from '../libs/identity/src/models/consent-notice.model.js';
import { ConsentNoticeSeed, SAMPLE_NOTICE_VERSION } from './consent-notice.sample.js';

const database = () => {
  const keys = new Set<string>();
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  return {
    calls, keys,
    runner: {
      async query(sql: string, bindings: readonly unknown[]) {
        calls.push({ sql, bindings });
        const key = JSON.stringify([bindings[1], bindings[2], bindings[3]]);
        const fresh = !keys.has(key);
        keys.add(key);
        return { rows: [], rowCount: fresh ? 1 : 0 } as never;
      },
    },
  };
};
let n = 0;
const seeder = () => new ConsentNoticeSeed(() => `n-${(n += 1)}`, () => Date.parse('2026-12-27T10:00:00.000Z'));

describe('ConsentNoticeSeed', () => {
  it('loads one notice per language, English and Hindi, and says how many rows it made', async () => {
    const db = database();
    expect(await seeder().seed(db.runner, 't1')).toBe(2);
    expect(db.calls.map((c) => c.bindings[2])).toEqual(['en', 'hi']);
    expect(db.calls.every((c) => c.bindings[3] === SAMPLE_NOTICE_VERSION && c.bindings[1] === 't1')).toBe(true);
  });

  it('gives the same result when loaded twice: the second run makes no row', async () => {
    const db = database();
    await seeder().seed(db.runner, 't1');
    expect(await seeder().seed(db.runner, 't1')).toBe(0);
    expect(db.keys.size).toBe(2);
    expect(db.calls.every((c) => /ON CONFLICT \(tenant_id, language, version\) DO NOTHING$/.test(c.sql))).toBe(true);
  });

  it('every value is a binding: the sample text is not in the query text', async () => {
    const db = database();
    await seeder().seed(db.runner, 't1');
    for (const c of db.calls) expect(c.sql).toMatch(/VALUES \(\$1, \$2, \$3, \$4, \$5, \$6, \$7, \$8, \$9\)/);
    expect(db.calls.some((c) => c.sql.includes('Aadhaar'))).toBe(false);
  });

  it('the sample passes the notice model: the learning record is the one required choice, and the never-kept note is there', async () => {
    const db = database();
    await seeder().seed(db.runner, 't1');
    for (const c of db.calls) {
      const b = c.bindings;
      const notice = ConsentNotice.from({ id: String(b[0]), tenant_id: String(b[1]), language: String(b[2]), version: String(b[3]), summary: String(b[4]), choices: JSON.parse(String(b[5])), never_kept_note: String(b[6]), full_text: String(b[7]), published_at: String(b[8]) });
      expect(notice.choices.filter((x) => x.required)).toHaveLength(1);
      expect(notice.never_kept_note.length).toBeGreaterThan(10);
    }
  });

  it('refuses a missing tenant', async () => {
    await expect(seeder().seed(database().runner, '')).rejects.toThrow(/tenant/);
  });
});
