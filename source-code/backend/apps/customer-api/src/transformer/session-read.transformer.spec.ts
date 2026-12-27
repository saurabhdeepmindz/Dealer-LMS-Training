/**
 * @file    session-read.transformer.spec.ts
 * @module  CustomerApi
 * @story   US-CUS02-001
 * @subtask ST-CUS02-001-BE-02
 * @tc      TC-CUS02-001-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the answer of API-AUTH-06 holds only the fields of the contract: the customer id, the name, the language, the idle and notice seconds, the end
 * of the session and the device kind; a mobile number, a token, an id of the row or any other field of the input never comes out (S03). The "not to be stored by
 * browsers or proxies" part of the same criterion is asserted on the real route in the controller spec (the route carries the no-store header).
 */
import { describe, expect, it } from 'vitest';
import { SessionReadTransformer } from './session-read.transformer.js';
import type { SessionReadView } from './session-read.transformer.js';

const read: SessionReadView = { customerId: 'C-0001', name: 'Asha', language: 'hi', idleSeconds: 90, noticeSeconds: 20, expiresAt: '2026-12-27T18:00:00.000Z', deviceKind: 'kiosk' };

describe('SessionReadTransformer.toResponse', () => {
  it('TC-CUS02-001-S03 answers 200 {data:{customerId, name, language, idleSeconds, noticeSeconds, expiresAt, deviceKind}} and nothing else', () => {
    const out = new SessionReadTransformer().toResponse(read);
    expect(out).toEqual({ data: read });
    expect(Object.keys(out.data)).toEqual(['customerId', 'name', 'language', 'idleSeconds', 'noticeSeconds', 'expiresAt', 'deviceKind']);
  });

  it('TC-CUS02-001-S03 carries the name and never a mobile number, in any spelling, even when the input holds one', () => {
    const dirty = { ...read, mobile: '9876543210', mobileNumber: '9876543210', phone: '9876543210', mobile_encrypted: 'k.iv.m', mobile_hash: 'h' } as unknown as SessionReadView;
    const text = JSON.stringify(new SessionReadTransformer().toResponse(dirty));
    expect(text).toContain('Asha');
    expect(text).not.toMatch(/9876543210|mobile|phone|k\.iv|"h"/i);
  });

  it('TC-CUS02-001-S03 leaves out every secret and every other field of the input: tokens, ids, tenant, refresh hash', () => {
    const dirty = { ...read, token: 'secret-token', accessToken: 'at-1', refreshToken: 'rt-1', id: 'cu1', tenant_id: 't1', refresh_hash: 'abc', password: 'pw-1' } as unknown as SessionReadView;
    const text = JSON.stringify(new SessionReadTransformer().toResponse(dirty));
    expect(text).not.toMatch(/secret-token|at-1|rt-1|cu1|t1|abc|pw-1/);
  });

  it('TC-CUS02-001-S03 refuses a result that is not shaped as the contract says, so a stored value is never copied as it is', () => {
    const t = new SessionReadTransformer();
    for (const bad of [undefined, {}, { ...read, customerId: '' }, { ...read, name: 7 }, { ...read, language: 'fr' }, { ...read, idleSeconds: '90' }, { ...read, noticeSeconds: 0 }, { ...read, expiresAt: 'tomorrow' }, { ...read, deviceKind: 'tablet' }]) {
      expect(() => t.toResponse(bad as never)).toThrow();
    }
  });

  it('TC-CUS02-001-S03 a name with markup is passed as plain text, unchanged, for the screen to encode', () => {
    const out = new SessionReadTransformer().toResponse({ ...read, name: '<b>Asha</b>' });
    expect(out.data.name).toBe('<b>Asha</b>');
  });
});
