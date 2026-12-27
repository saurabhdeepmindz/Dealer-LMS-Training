/**
 * @file    public-routes.spec.ts
 * @module  Config
 * @story   US-PLT01-001
 * @subtask ST-PLT01-001-BE-03
 * @tc      TC-PLT01-001-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the written public list is frozen and every line of it is a well-formed route with a reason.
 */
import { describe, expect, it } from 'vitest';
import { PublicRouteList } from '../libs/security/src/services/public-route-list.service.js';
import { PublicRoutes } from './public-routes.js';

describe('PublicRoutes', () => {
  it('is a frozen list', () => {
    expect(Array.isArray(PublicRoutes)).toBe(true);
    expect(Object.isFrozen(PublicRoutes)).toBe(true);
  });

  it('holds only lines that PublicRouteList accepts (no wildcard, known method, path from the root)', () => {
    expect(() => new PublicRouteList(PublicRoutes)).not.toThrow();
  });

  it('gives one line per route with a reason and no duplicate', () => {
    const keys = PublicRoutes.map((r) => `${r.method} ${r.path}`);
    expect(new Set(keys).size).toBe(keys.length);
    for (const r of PublicRoutes) expect(r.reason.trim().length).toBeGreaterThan(5);
  });

  it('is empty until a story adds a route (no story of the foundation names a public route)', () => {
    expect(PublicRoutes).toHaveLength(0);
  });
});
