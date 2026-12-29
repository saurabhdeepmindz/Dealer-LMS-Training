/**
 * @file    local-stand-ins-refusal.spec.ts
 * @module  Tests
 * @fix     DEF-PLT-001
 *
 * In plain words: every stand-in is refused when the environment is anything but `local`.
 */
import { describe, expect, it } from 'vitest';
import { STAND_IN_NAMES, localStandIn } from '../../libs/local-stand-ins/src/index.js';

const REFUSED = ['test', 'staging', 'production', 'LOCAL', 'local ', '', undefined];

describe.each(STAND_IN_NAMES)('stand-in %s', (name) => {
  it.each(REFUSED)('is refused when APP_ENV is %j', (appEnv) => {
    expect(() => localStandIn(appEnv, name)).toThrow(/APP_ENV/);
  });

  it('is made when APP_ENV is local', () => {
    expect(localStandIn('local', name)).toBeTypeOf('object');
  });
});
