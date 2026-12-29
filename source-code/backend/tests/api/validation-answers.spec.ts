/**
 * @file    validation-answers.spec.ts
 * @module  Tests
 * @story   DEF-PLT-003
 *
 * In plain words: hostile inputs and the answer the caller gets for each. The answers in the fixture were recorded from
 * our own validation before class-validator came in; they are fixed. A changed answer is a changed input check.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { answer } from './support/validation-run.js';
import type { Case } from './support/validation-run.js';
import { SUBJECTS } from './support/validation-subjects.js';

const FIXED = JSON.parse(readFileSync(join(import.meta.dirname, 'fixtures', 'validation-answers.json'), 'utf8')) as Record<string, { case: Case; answer: string }[]>;

describe('DEF-PLT-003 hostile inputs get the same answers as before', () => {
  it('has recorded answers for every input check there is', () => {
    expect(Object.keys(FIXED).sort()).toEqual(Object.keys(SUBJECTS).sort());
  });

  it.each(Object.keys(FIXED))('%s', (name) => {
    const different = FIXED[name]!.filter((one) => answer(SUBJECTS[name]!, one.case) !== one.answer)
      .map((one) => ({ input: one.case.input.slice(0, 120), type: one.case.type, before: one.answer.slice(0, 200), now: answer(SUBJECTS[name]!, one.case).slice(0, 200) }));
    expect(different.slice(0, 5)).toEqual([]);
  });
});
