/**
 * @file    sri-hashes.spec.ts
 * @module  Frontend
 * @story   US-PLT01-003
 * @subtask ST-PLT01-003-FE-05
 * @tc      TC-PLT01-003-S04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a script or style from another origin is used only with the hash written down for it; a file that is not on
 * the list is refused, and a file whose bytes changed does not match its hash.
 */
import { SriHashes } from '../../src/lib/security/sri-hashes';

const URL_A = 'https://cdn.example.test/lib/widget.min.js';
const bytes = new TextEncoder().encode('console.log("widget v1");');
const integrity = SriHashes.compute(bytes);
const hashes = new SriHashes({ [URL_A]: integrity });

describe('SriHashes', () => {
  it('computes a sha384 value in the form the browser reads', () => {
    expect(integrity).toMatch(/^sha384-[A-Za-z0-9+/]{64}$/);
    expect(SriHashes.compute(new TextEncoder().encode(''))).toBe('sha384-OLBgp1GsljhM2TJ+sbHjaiH9txEUvgdDTAzHv2P24donTt6/529l+9Ua0vFImLlb');
  });

  it('gives the integrity attribute and the cross-origin setting for a listed file', () => {
    expect(hashes.forUrl(URL_A)).toEqual({ integrity, crossOrigin: 'anonymous' });
  });

  it('refuses a cross-origin file that is not on the list (no hash, no load)', () => {
    expect(() => hashes.forUrl('https://cdn.example.test/lib/other.js')).toThrow();
    expect(() => hashes.forUrl('https://evil.example.test/x.js')).toThrow();
  });

  it('refuses a look-alike of a listed address (query, fragment, other case of the path, other port)', () => {
    for (const u of [`${URL_A}?v=2`, `${URL_A}#x`, URL_A.replace('widget', 'Widget'), 'https://cdn.example.test:8443/lib/widget.min.js', URL_A.replace('https', 'http')]) {
      expect(() => hashes.forUrl(u)).toThrow();
    }
  });

  it('returns nothing for a file of the site itself (a path with no host)', () => {
    expect(hashes.forUrl('/_next/static/app.js')).toBeNull();
  });

  it('refuses addresses that are odd (protocol-relative, javascript:, data:)', () => {
    for (const u of ['//cdn.example.test/x.js', 'javascript:alert(1)', 'data:text/javascript,alert(1)', '']) expect(() => hashes.forUrl(u)).toThrow();
  });

  it('a changed file does not match its hash', () => {
    expect(hashes.matches(URL_A, bytes)).toBe(true);
    expect(hashes.matches(URL_A, new TextEncoder().encode('console.log("widget v2 with a backdoor");'))).toBe(false);
    expect(hashes.matches('https://cdn.example.test/lib/other.js', bytes)).toBe(false);
  });

  it('refuses a list with a bad address or a bad hash at start', () => {
    expect(() => new SriHashes({ 'http://a.test/x.js': integrity })).toThrow();
    expect(() => new SriHashes({ [URL_A]: 'md5-abc' })).toThrow();
    expect(() => new SriHashes({ [URL_A]: 'sha384-short' })).toThrow();
    expect(() => new SriHashes({ [URL_A]: `${integrity} sha512-x` })).toThrow();
  });

  it('starts with an empty list: the page loads nothing from another origin', () => {
    expect(() => new SriHashes().forUrl(URL_A)).toThrow();
  });
});
