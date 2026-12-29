/**
 * @file    public-routes.spec.ts
 * @module  Config
 * @story   US-PLT01-001, US-CUS01-001
 * @subtask ST-PLT01-001-BE-03, ST-CUS01-001-BE-14
 * @tc      TC-PLT01-001-S01, TC-CUS01-001-S01
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the written public list is frozen and every line of it is a well-formed route with a reason. The five public
 * customer routes of the welcome, consent, registration and code steps are the only lines on it; every other customer route stays
 * closed without a valid token.
 */
import { describe, expect, it } from 'vitest';
import { PublicRouteList } from '../libs/security/src/services/public-route-list.service.js';
import { PublicRoutes } from './public-routes.js';

const BASE = '/api/customer/v1/auth';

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
    // The foundation stories add no line; the only lines are the public customer routes of EPIC-CUS-01 (ST-CUS01-001-BE-14) and the token refresh (DEF-PLT-010).
    expect(PublicRoutes.filter((r) => !r.path.startsWith(`${BASE}/`))).toHaveLength(0);
    expect(PublicRoutes).toHaveLength(6);
  });

  it('TC-CUS01-001-S01: lists the entry and the consent notice as GET, and the register, code request, code check and token refresh as POST', () => {
    const keys = PublicRoutes.map((r) => `${r.method} ${r.path}`).sort();
    expect(keys).toEqual([`GET ${BASE}/consent-notice`, `GET ${BASE}/entry`, `POST ${BASE}/code/request`, `POST ${BASE}/code/verify`, `POST ${BASE}/register`, `POST ${BASE}/token/refresh`]);
  });

  it('names where each public route takes its tenant from: the dealer token for the entry, the notice and the register, the registration handle for the two code routes', () => {
    const from = Object.fromEntries(PublicRoutes.map((r) => [`${r.method} ${r.path.replace(BASE, '')}`, r.tenantFrom]));
    expect(from).toEqual({
      'GET /entry': 'dealerToken', 'GET /consent-notice': 'dealerToken', 'POST /register': 'dealerToken',
      'POST /code/request': 'registration', 'POST /code/verify': 'registration', 'POST /token/refresh': undefined,
    });
  });

  it('TC-CUS01-001-S01: PublicRouteList opens the six routes without a session and keeps every other customer route closed', () => {
    const list = new PublicRouteList(PublicRoutes);
    expect(list.isPublic('GET', `${BASE}/entry`)).toBe(true);
    expect(list.isPublic('GET', `${BASE}/consent-notice?language=en`)).toBe(true);
    expect(list.isPublic('POST', `${BASE}/register`)).toBe(true);
    expect(list.isPublic('POST', `${BASE}/code/request`)).toBe(true);
    expect(list.isPublic('POST', `${BASE}/code/verify`)).toBe(true);
    expect(list.isPublic('POST', `${BASE}/token/refresh`)).toBe(true);
    for (const [m, p] of [['POST', `${BASE}/consent/withdraw`], ['GET', `${BASE}/session`], ['POST', `${BASE}/session/end`], ['GET', `${BASE}/token/refresh`], ['PATCH', `${BASE}/profile/language`], ['DELETE', `${BASE}/entry`], ['GET', `${BASE}/register`]] as const) {
      expect(list.isPublic(m, p)).toBe(false);
    }
  });
});
