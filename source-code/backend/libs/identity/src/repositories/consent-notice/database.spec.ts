/**
 * @file    database.spec.ts
 * @module  Identity
 * @story   US-CUS01-002
 * @subtask ST-CUS01-002-BE-11
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the database repository filters by tenant and language with binding values, orders newest first and takes one row.
 */
import { describe, expect, it } from 'vitest';
import { ConsentNoticeRepository } from './contract.js';
import { DatabaseConsentNoticeRepository } from './database.js';

const runnerOf = (rows: unknown[]) => {
  const calls: { sql: string; bindings: readonly unknown[] }[] = [];
  return { calls, runner: { async query(sql: string, bindings: readonly unknown[]) { calls.push({ sql, bindings }); return { rows, rowCount: rows.length } as never; } } };
};
const dbRow = { id: 'n1', tenant_id: 't1', language: 'en', version: 'v1', summary: 's', choices: [{ key: 'learning-record', required: true, label: 'l', text: 't' }], never_kept_note: 'n', full_text: 'f', published_at: new Date('2026-12-01T00:00:00.000Z') };

describe('DatabaseConsentNoticeRepository', () => {
  it('is a ConsentNoticeRepository', () => {
    expect(new DatabaseConsentNoticeRepository(runnerOf([]).runner)).toBeInstanceOf(ConsentNoticeRepository);
  });

  it('findCurrent filters by tenant, language and publish time with bindings, newest first, one row', async () => {
    const { runner, calls } = runnerOf([dbRow]);
    const found = await new DatabaseConsentNoticeRepository(runner).findCurrent('t1', "en'; drop table consent_notice;--", '2026-12-27T10:00:00.000Z');
    expect(found).toMatchObject({ id: 'n1', version: 'v1', published_at: '2026-12-01T00:00:00.000Z' });
    expect(calls[0]!.sql).toMatch(/WHERE tenant_id = \$1 AND language = \$2 AND published_at <= \$3 ORDER BY published_at DESC LIMIT 1$/);
    expect(calls[0]!.sql).not.toContain('drop table');
    expect(calls[0]!.bindings).toEqual(['t1', "en'; drop table consent_notice;--", '2026-12-27T10:00:00.000Z']);
  });

  it('reads the choices whether the driver gives them parsed or as text', async () => {
    const asText = runnerOf([{ ...dbRow, choices: JSON.stringify(dbRow.choices) }]);
    expect((await new DatabaseConsentNoticeRepository(asText.runner).findCurrent('t1', 'en', 'x'))?.choices).toHaveLength(1);
  });

  it('gives undefined when there is no row', async () => {
    expect(await new DatabaseConsentNoticeRepository(runnerOf([]).runner).findCurrent('t1', 'en', 'x')).toBeUndefined();
  });
});
