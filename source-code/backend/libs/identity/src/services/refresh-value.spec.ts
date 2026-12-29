/**
 * @file    refresh-value.spec.ts
 * @module  Identity
 * @story   DEF-PLT-010
 *
 * In plain words: the tenant part of a refresh value is read strictly; it is only a place to look, never a proof.
 */
import { describe, expect, it } from 'vitest';
import { PLATFORM_TENANT_ID } from '@libs/database';
import { tenantOfRefreshValue } from './refresh-value.js';

const TENANT = '3f2b8c1e-9d4a-4c7b-8a21-5e6f7a8b9c0d';
const SECRET = 'a'.repeat(43);

describe('DEF-PLT-010 tenantOfRefreshValue', () => {
  it('reads the tenant of a well formed value', () => {
    expect(tenantOfRefreshValue(`${TENANT}.${SECRET}`)).toBe(TENANT);
  });
  it.each([
    '', SECRET, TENANT, `${TENANT}.`, `.${SECRET}`, `${TENANT}.short`, `${TENANT}.${SECRET}.x`, `${TENANT.toUpperCase()}.${SECRET}`, `t-1.${SECRET}`, `${TENANT}.${SECRET} `,
    `00000000-0000-0000-0000-000000000000.${SECRET}`, `${PLATFORM_TENANT_ID}.${SECRET}`, `${TENANT}.${'a'.repeat(600)}`,
  ])('gives nothing for "%s"', (value) => {
    expect(tenantOfRefreshValue(value)).toBeUndefined();
  });
});
