/**
 * @file    vehicle-model-query.dto.spec.ts
 * @module  CustomerApi
 * @story   US-CUS03-005
 * @subtask ST-CUS03-005-BE-02
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the query of the vehicle model list accepts a page size from 1 to 100 (also as text from the address), a cursor of digits and a search of up to 50 plain characters, refuses each wrong value by field name and refuses every field that is not listed.
 */
import { describe, expect, it } from 'vitest';
import { StrictValidationPipe } from '@libs/core';
import { VehicleModelQueryDto } from './vehicle-model-query.dto.js';

const pipe = new StrictValidationPipe(VehicleModelQueryDto.schemas);
const run = (v: unknown) => pipe.transform(v, { type: 'query' });
const fieldOf = (v: unknown): string[] => {
  try { run(v); } catch (e) { return ((e as { fields: { field: string }[] }).fields ?? []).map((f) => f.field); }
  return [];
};

describe('VehicleModelQueryDto', () => {
  it('accepts no field at all, and each field at its limits', () => {
    expect(run({})).toEqual({});
    expect(run({ limit: 1, cursor: '0', search: 'a'.repeat(50) })).toEqual({ limit: 1, cursor: '0', search: 'a'.repeat(50) });
    expect(run({ limit: 100 })).toEqual({ limit: 100 });
  });

  it('accepts the page size as text from the address and gives a number', () => {
    expect(run({ limit: '25' })).toEqual({ limit: 25 });
  });

  it('refuses a page size of 0, 101, a fraction, a negative number, text and null by name', () => {
    for (const limit of [0, 101, 1.5, -3, 'many', null, [5]]) expect(fieldOf({ limit }), String(limit)).toEqual(['limit']);
  });

  it('refuses a search of 51 characters, a search that is not text and one with markup characters', () => {
    for (const search of ['a'.repeat(51), 5, null, '<script>', 'a;b']) expect(fieldOf({ search }), String(search)).toEqual(['search']);
    expect(run({ search: 'City 100' })).toEqual({ search: 'City 100' });
  });

  it('refuses a cursor that is not digits, is empty or is too long', () => {
    for (const cursor of ['-1', 'abc', '', '1'.repeat(10), 7]) expect(fieldOf({ cursor }), String(cursor)).toEqual(['cursor']);
  });

  it('refuses every field that is not listed (a tenant, a customer, a filter, a sort)', () => {
    for (const extra of ['tenantId', 'customerId', 'covered', 'sort', 'offset', '__proto__']) expect(fieldOf(JSON.parse(`{"${extra}":"x"}`)), extra).toEqual([extra]);
  });
});
