/**
 * @file    public-route-list.service.spec.ts
 * @module  Security
 * @story   US-PLT01-001
 * @subtask ST-PLT01-001-BE-02
 * @tc      TC-PLT01-001-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: only a route written on the public list is open; everything else is closed.
 */
import { describe, expect, it } from 'vitest';
import { PublicRouteList } from './public-route-list.service.js';

const LIST = [
  { method: 'GET', path: '/health' },
  { method: 'POST', path: '/sign-in' },
  { method: 'GET', path: '/certificates/verify/:code' },
] as const;

describe('PublicRouteList.isPublic', () => {
  const list = new PublicRouteList(LIST);

  it('is true for a route on the written list', () => {
    expect(list.isPublic('GET', '/health')).toBe(true);
    expect(list.isPublic('POST', '/sign-in')).toBe(true);
  });

  it('is false for a route that is not on the list (closed by default)', () => {
    expect(list.isPublic('GET', '/users')).toBe(false);
    expect(list.isPublic('DELETE', '/health')).toBe(false);
  });

  it('ignores the method case, the query string and a trailing slash', () => {
    expect(list.isPublic('get', '/health/')).toBe(true);
    expect(list.isPublic('GET', '/health?x=1')).toBe(true);
  });

  it('matches a :name segment with exactly one segment and never a longer path', () => {
    expect(list.isPublic('GET', '/certificates/verify/abc123')).toBe(true);
    expect(list.isPublic('GET', '/certificates/verify/abc/def')).toBe(false);
    expect(list.isPublic('GET', '/certificates/verify')).toBe(false);
  });

  it('does not let a path trick open a route (dot segments, double slash, encoded slash)', () => {
    expect(list.isPublic('GET', '/health/../users')).toBe(false);
    expect(list.isPublic('GET', '//health')).toBe(false);
    expect(list.isPublic('GET', '/certificates/verify/a%2Fb')).toBe(false);
  });

  it('is false for an empty or missing list and for a non-text path', () => {
    expect(new PublicRouteList([]).isPublic('GET', '/health')).toBe(false);
    expect(list.isPublic('GET', undefined as unknown as string)).toBe(false);
  });

  it('refuses to start with a bad entry (wildcard, no leading slash, odd method)', () => {
    expect(() => new PublicRouteList([{ method: 'GET', path: '/a/*' }])).toThrow();
    expect(() => new PublicRouteList([{ method: 'GET', path: 'health' }])).toThrow();
    expect(() => new PublicRouteList([{ method: 'FETCH', path: '/a' }])).toThrow();
  });

  it('keeps its own copy: changing the list after the start changes nothing', () => {
    const own: { method: string; path: string }[] = [{ method: 'GET', path: '/health' }];
    const copy = new PublicRouteList(own);
    own.push({ method: 'GET', path: '/users' });
    expect(copy.isPublic('GET', '/users')).toBe(false);
  });
});
