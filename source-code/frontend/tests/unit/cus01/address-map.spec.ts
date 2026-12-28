/**
 * @file    address-map.spec.ts
 * @module  Frontend
 * @story   US-CUS01-007
 * @subtask ST-CUS01-007-FE-22
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: every page address of the customer screens is written once in the address map; a link keeps the dealer token and the
 * language in the address and encodes them, so a hostile value cannot add a parameter or break the link.
 */
import { LEGACY_ADDRESSES, ROUTES, routeWith } from '@/constants/addressMap';

describe('AddressMap', () => {
  it('names the addresses of the four screens, home, menu and the ended page', () => {
    expect(ROUTES).toEqual({ welcome: '/', register: '/register', consent: '/consent', code: '/code', home: '/home', menu: '/menu', ended: '/ended', certificate: '/certificate', learnLesson: '/learn/:stage/:lesson', learnComplete: '/learn/:stage/complete', assessment: '/assessment', comingSoon: '/coming-soon' });
  });

  it('writes every address once, each starting with a slash', () => {
    const values = Object.values(ROUTES);
    expect(new Set(values).size).toBe(values.length);
    for (const v of values) expect(v.startsWith('/')).toBe(true);
  });

  it('keeps the legacy table (empty for these screens)', () => {
    expect(LEGACY_ADDRESSES).toEqual({});
  });

  it('adds the dealer token and the language to an address', () => {
    expect(routeWith(ROUTES.register, { dealerToken: 'abc.def', lang: 'hi' })).toBe('/register?dealerToken=abc.def&lang=hi');
  });

  it('leaves out empty values and returns the bare address when nothing is left', () => {
    expect(routeWith(ROUTES.code, { dealerToken: '', lang: undefined })).toBe('/code');
    expect(routeWith(ROUTES.code)).toBe('/code');
    expect(routeWith(ROUTES.consent, { lang: 'en' })).toBe('/consent?lang=en');
  });

  it('encodes a hostile value so no parameter or markup is added', () => {
    const out = routeWith(ROUTES.register, { dealerToken: 'a&lang=hi"><script>' });
    expect(out).toBe('/register?dealerToken=a%26lang%3Dhi%22%3E%3Cscript%3E');
    expect(out).not.toMatch(/[<>"]/);
  });
});
