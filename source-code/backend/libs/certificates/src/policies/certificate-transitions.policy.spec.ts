/**
 * @file    certificate-transitions.policy.spec.ts
 * @module  Certificates
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-11
 * @tc      TC-CUS07-001-S02
 * @ac      AC-US-CUS07-001-09
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: a certificate may go from nothing to issued and from issued to revoked, and no other step; a refused step throws the standard 409 error of the platform
 * policy and the status stays as it was.
 */
import { describe, expect, it } from 'vitest';
import { StatusTransitionPolicy } from '@libs/core';
import { CertificateTransitions } from './certificate-transitions.policy.js';

const policy = new StatusTransitionPolicy();
const transitions = new CertificateTransitions(policy);

describe('CertificateTransitions', () => {
  it('writes the table: none to issued, issued to revoked, revoked to nothing', () => {
    const t = transitions.table();
    expect(t.name).toBe('certificate');
    expect(t.allowed).toEqual({ none: ['issued'], issued: ['revoked'], revoked: [] });
    expect(Object.isFrozen(t)).toBe(true);
    expect(Object.isFrozen(t.allowed)).toBe(true);
  });

  it('the platform policy reads the table (it is a plain transition table)', () => {
    expect(policy.isAllowed(transitions.table(), 'none', 'issued')).toBe(true);
    expect(policy.isAllowed(transitions.table(), 'issued', 'revoked')).toBe(true);
  });

  it('TC-CUS07-001-S02 refuses issued back to not earned with the standard 409 error and the status stays', () => {
    let status = 'issued';
    const move = (to: string): void => {
      transitions.assertAllowed(status, to);
      status = to;
    };
    expect(() => move('none')).toThrowError(expect.objectContaining({ code: 'ILLEGAL_TRANSITION', status: 409 }));
    expect(status).toBe('issued');
  });

  it('TC-CUS07-001-S02 refuses every step that is not in the table, one below and one above the allowed ones', () => {
    for (const [from, to] of [['none', 'revoked'], ['issued', 'issued'], ['revoked', 'issued'], ['revoked', 'none'], ['none', 'none'], ['issued', 'none']]) {
      expect(() => transitions.assertAllowed(from as string, to as string), `${from} to ${to}`).toThrow();
    }
  });

  it('TC-CUS07-001-S02 allows the two steps and says nothing', () => {
    expect(() => transitions.assertAllowed('none', 'issued')).not.toThrow();
    expect(() => transitions.assertAllowed('issued', 'revoked')).not.toThrow();
  });

  it('TC-CUS07-001-S02 refuses a name from the object prototype or a name that is not a status', () => {
    expect(() => transitions.assertAllowed('constructor', 'issued')).toThrow();
    expect(() => transitions.assertAllowed('issued', '__proto__')).toThrow();
    expect(() => transitions.assertAllowed('issued', 'Revoked')).toThrow();
  });
});
