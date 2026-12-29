/**
 * @file    no-sql-runner.spec.ts
 * @module  Database
 * @story   DEF-PLT-009
 *
 * In plain words: neither the outbox repository nor its contract takes the hand-made SqlRunner handle.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

describe('DEF-PLT-009 the outbox repository', () => {
  it.each(['contract.ts', 'database.ts'])('%s names no SqlRunner', (file) => {
    expect(readFileSync(join(import.meta.dirname, file), 'utf8')).not.toContain('SqlRunner');
  });
});
