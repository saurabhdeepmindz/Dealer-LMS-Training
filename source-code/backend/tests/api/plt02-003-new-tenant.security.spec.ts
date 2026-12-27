/**
 * @file    plt02-003-new-tenant.security.spec.ts
 * @module  Tests
 * @story   US-PLT02-003
 * @subtask ST-PLT02-003-BE-01
 * @status  placeholder
 * @since   2026-12-27
 *
 * In plain words: the two security tests of the story "Platform administrator puts a new tenant into service by configuration and
 * content only". They are placeholders that fail with "not built" until the cards of the story are built; the cards 003-BE-12 and
 * 003-BE-11 make them real. Results go to docs/releases/R3/sprints/S05/test-results/security/.
 */
import { describe, it } from 'vitest';

const notBuilt = (cards: string): never => {
  throw new Error(`not built: ${cards}`);
};

describe('US-PLT02-003 security tests', () => {
  /** @tc TC-PLT02-003-S01 @ac AC-US-PLT02-003-05 @owasp AC-SEC-PLT02-X-14
   * Given a new tenant created by configuration, when its data and files are used, then the tenant filter, per-tenant file prefixes and per-tenant secrets apply from the first request. */
  it('TC-PLT02-003-S01 placeholder', () => notBuilt('003-BE-12'));

  /** @tc TC-PLT02-003-S02 @ac AC-US-PLT02-003-06 @owasp AC-SEC-PLT02-X-15
   * Given an administrator action on an environment, a deployment or a tenant creation, when it happens, then an audit entry records who, what, when and from where. */
  it('TC-PLT02-003-S02 placeholder', () => notBuilt('003-BE-11'));
});
