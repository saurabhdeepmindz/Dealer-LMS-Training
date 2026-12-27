/**
 * @file    auth-types.spec.ts
 * @module  Frontend
 * @story   US-CUS01-007
 * @subtask ST-CUS01-007-FE-07
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the types of the sign-in screens come with small checks that decide whether an answer of the server has the shape
 * the contract says, so a wrong answer is refused before a screen shows it.
 */
import { CODE_ERROR_CODES, ENTRY_STATES, isCodeErrorCode, isEntryState, isLanguage } from '@/features/auth/types/auth.types';

describe('AuthTypes', () => {
  it('knows the two languages and nothing else', () => {
    expect(isLanguage('en')).toBe(true);
    expect(isLanguage('hi')).toBe(true);
    for (const v of ['EN', 'fr', '', null, undefined, 1, {}]) expect(isLanguage(v)).toBe(false);
  });

  it('names the entry states of API-AUTH-09', () => {
    expect([...ENTRY_STATES]).toEqual(['ACTIVE', 'DEALER_INACTIVE']);
    expect(isEntryState('ACTIVE')).toBe(true);
    expect(isEntryState('DEALER_INACTIVE')).toBe(true);
    expect(isEntryState('active')).toBe(false);
  });

  it('names the code error states of API-AUTH-03', () => {
    expect([...CODE_ERROR_CODES]).toEqual(['CODE_WRONG', 'CODE_EXPIRED', 'CODE_LOCKED', 'CODE_RATE_LIMITED']);
    expect(isCodeErrorCode('CODE_WRONG')).toBe(true);
    expect(isCodeErrorCode('CODE_EXPIRED')).toBe(true);
    expect(isCodeErrorCode('CODE_LOCKED')).toBe(true);
    expect(isCodeErrorCode('SOMETHING_ELSE')).toBe(false);
  });
});
