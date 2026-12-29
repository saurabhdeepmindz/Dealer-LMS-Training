/**
 * @file    customer-session-guard.spec.ts
 * @module  CustomerApi
 * @story   DEF-PLT-001
 * @subtask DEF-PLT-001
 *
 * In plain words: a call passes only when both checks pass, and an idle session stops before the live-session check.
 */
import { describe, expect, it, vi } from 'vitest';
import { CustomerSessionGuard } from './customer-session-guard.js';

const context = {} as never;
const passes = () => ({ canActivate: vi.fn().mockResolvedValue(true) });

describe('DEF-PLT-001 CustomerSessionGuard', () => {
  it('passes when both pass, the idle check first', async () => {
    const order: string[] = [];
    const guard = new CustomerSessionGuard(
      { canActivate: async () => (order.push('idle'), true) },
      { canActivate: async () => (order.push('session'), true) },
    );
    expect(await guard.canActivate(context)).toBe(true);
    expect(order).toEqual(['idle', 'session']);
  });

  it('does not reach the session check when the idle check refuses', async () => {
    const session = passes();
    const guard = new CustomerSessionGuard({ canActivate: async () => Promise.reject(new Error('idle')) }, session);
    await expect(guard.canActivate(context)).rejects.toThrow('idle');
    expect(session.canActivate).not.toHaveBeenCalled();
  });

  it('refuses when the session check refuses', async () => {
    expect(await new CustomerSessionGuard(passes(), { canActivate: async () => false }).canActivate(context)).toBe(false);
  });
});
