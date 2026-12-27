/**
 * @file    error-text.spec.ts
 * @module  Frontend
 * @story   US-CUS02-010
 * @subtask ST-CUS02-010-FE-03
 * @contract none
 * @owasp   A05 AC-SEC-CUS-23-01, A07 AC-SEC-CUS-23-02
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: a failure becomes a fixed customer text chosen only from the code of the standard body; nothing the server wrote
 * (stack, query, path, library) reaches the screen; the text for a code that could not be sent is the same for every number.
 */
import { ErrorText } from '@/lib/error-text';
import { ApiError } from '@/lib/api-client';
import { makeText } from '@/lib/use-text';
import { LanguageStore } from '@/store/language.store';

const mem = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) }; };
const make = (lang: 'en' | 'hi' = 'en') => new ErrorText(makeText(new LanguageStore(mem(), lang)));
const err = (status: number, code: string, message = 'm') => new ApiError(status, code, message, []);

describe('TC-CUS02-010-S01 ErrorText.forResponse (A05)', () => {
  it.each([
    [err(0, 'NETWORK_ERROR'), 'error.network'],
    [err(500, 'INTERNAL_ERROR'), 'error.server'],
    [err(503, 'SOMETHING'), 'error.server'],
    [err(422, 'VALIDATION_FAILED'), 'error.validation'],
    [err(404, 'LESSON_NOT_FOUND'), 'error.notFound'],
    [err(429, 'RATE_LIMITED'), 'error.rateLimited'],
    [err(401, 'UNAUTHENTICATED'), 'error.session'],
    [err(403, 'FORBIDDEN'), 'error.forbidden'],
    [err(418, 'ODD'), 'error.unknown'],
  ])('maps %s to its fixed text', (e, key) => {
    expect(make().forResponse(e)).toBe(makeText(new LanguageStore(mem(), 'en'))(key));
  });

  it('ignores the message the server sent, even with a stack, a query, a path or a library name', () => {
    const nasty = 'SELECT * FROM progress at /srv/app/node_modules/typeorm/Repository.js:42 QueryFailedError stack';
    const out = make().forResponse(err(500, 'INTERNAL_ERROR', nasty));
    expect(out).not.toMatch(/SELECT|node_modules|typeorm|QueryFailed|stack|\/srv/i);
    expect(out).toBe(make().forResponse(err(500, 'INTERNAL_ERROR', 'other words')));
  });

  it('reads a plain standard body (not only an ApiError) by its code', () => {
    expect(make().forResponse({ error: { code: 'VALIDATION_FAILED', message: 'x /etc/passwd' } })).toBe(make().forResponse(err(422, 'VALIDATION_FAILED')));
  });

  it('gives the unknown text for anything that is not a standard failure', () => {
    for (const bad of [undefined, null, 'text', 42, {}, { error: 'x' }, new Error('boom at /a/b.js')]) {
      const out = make().forResponse(bad);
      expect(out).toBe(make().forResponse(err(418, 'ODD')));
      expect(out).not.toContain('boom');
    }
  });

  it('answers in Hindi in Hindi', () => {
    expect(make('hi').forResponse(err(0, 'NETWORK_ERROR'))).toMatch(/[\u0900-\u097F]/);
  });

  it('every text it can return is free of technical words', () => {
    for (const e of [err(0, 'NETWORK_ERROR'), err(500, 'X'), err(422, 'VALIDATION_FAILED'), err(404, 'NOT_FOUND'), err(429, 'RATE_LIMITED'), err(401, 'U'), err(403, 'F'), err(418, 'ODD')]) {
      expect(make().forResponse(e)).not.toMatch(/stack|sql|exception|undefined|null|\/api\//i);
    }
  });
});

describe('TC-CUS02-010-S02 ErrorText.forCodeFailure (A07)', () => {
  it('gives the same text whether or not the number is registered', () => {
    const t = make();
    expect(t.forCodeFailure({ registered: true } as never)).toBe(t.forCodeFailure({ registered: false } as never));
    expect(t.forCodeFailure()).toBe(t.forCodeFailure('9876543210'));
  });
  it('never says that an account exists or not', () => {
    expect(make().forCodeFailure()).not.toMatch(/registered|account|exists|not found|already/i);
  });
  it('is the same for a network failure and a server failure of the code call', () => {
    const t = make();
    expect(t.forCodeFailure(err(0, 'NETWORK_ERROR'))).toBe(t.forCodeFailure(err(404, 'NOT_FOUND')));
  });
});
