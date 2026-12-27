/**
 * @file    security-header-set.spec.ts
 * @module  Frontend
 * @story   US-PLT01-003
 * @subtask ST-PLT01-003-FE-03
 * @tc      TC-PLT01-003-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the page shell's header set holds the content policy (with a nonce per response), no content-type guessing, frame
 * protection, the referrer policy and the transport policy; a weak nonce or a loose source is refused.
 */
import { SecurityHeaderSet } from '../../src/lib/security/security-header-set';

const set = new SecurityHeaderSet();
const nonce = 'dGVzdC1ub25jZS0xMjM0NTY3OA==';

describe('SecurityHeaderSet', () => {
  it('builds the five protections', () => {
    const h = set.build(nonce);
    expect(h['X-Content-Type-Options']).toBe('nosniff');
    expect(h['X-Frame-Options']).toBe('DENY');
    expect(h['Referrer-Policy']).toBe('strict-origin-when-cross-origin');
    expect(h['Strict-Transport-Security']).toBe('max-age=63072000; includeSubDomains');
    expect(h['Content-Security-Policy']).toBeTruthy();
  });

  it('the content policy names the nonce, forbids plugins, framing and other bases, and has no unsafe keyword or star', () => {
    const csp = set.build(nonce)['Content-Security-Policy'] as string;
    expect(csp).toContain(`script-src 'self' 'nonce-${nonce}' 'strict-dynamic'`);
    expect(csp).toContain(`style-src 'self' 'nonce-${nonce}'`);
    for (const d of ["default-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'", 'upgrade-insecure-requests']) expect(csp).toContain(d);
    expect(csp).not.toMatch(/unsafe-inline|unsafe-eval|\*/);
    expect(csp.match(/data:/g) ?? []).toHaveLength(1);
    expect(csp).toContain("img-src 'self' data: blob:");
  });

  it('adds the listed outside sources to the right directive only', () => {
    const h = new SecurityHeaderSet({ connect: ['https://api.example.test'], media: ['https://video.example.test'] }).build(nonce);
    const csp = h['Content-Security-Policy'] as string;
    expect(csp).toContain("connect-src 'self' https://api.example.test");
    expect(csp).toContain("media-src 'self' https://video.example.test");
    expect(csp).toContain("script-src 'self' 'nonce-");
    expect(csp.split('script-src')[1]?.split(';')[0]).not.toContain('example.test');
  });

  it('refuses a nonce that is missing, short or has odd characters (it would break the policy)', () => {
    for (const bad of ['', 'short', "abc'; script-src *", 'a b c d e f g h i j k l', undefined, 5]) {
      expect(() => set.build(bad as never)).toThrow();
    }
  });

  it('refuses an outside source that is a star, a keyword, a path or not https', () => {
    for (const bad of ['*', "'unsafe-inline'", 'https://a.test/path', 'http://a.test', 'a.test', 'https://*.a.test', 'https://a.test; script-src *']) {
      expect(() => new SecurityHeaderSet({ connect: [bad] })).toThrow();
    }
  });

  it('turns off camera and location and allows the microphone for the page only', () => {
    expect(set.build(nonce)['Permissions-Policy']).toBe('camera=(), geolocation=(), microphone=(self)');
  });

  it('makes a new random nonce each time, long enough to be guessed only by chance', () => {
    const a = SecurityHeaderSet.newNonce();
    const b = SecurityHeaderSet.newNonce();
    expect(a).not.toBe(b);
    expect(a).toMatch(/^[A-Za-z0-9+/=]{22,}$/);
    expect(() => set.build(a)).not.toThrow();
  });

  it('returns a new object each time that the caller may not use to change the set', () => {
    const h = set.build(nonce);
    expect(Object.isFrozen(h)).toBe(true);
    expect(set.build(nonce)).not.toBe(h);
  });
});
