/**
 * @file    programme-etag.service.spec.ts
 * @module  Learning
 * @story   US-CUS03-001
 * @subtask ST-CUS03-001-BE-06
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: ProgrammeEtag makes a strong tag from the tenant, the published version and the module switches (the same input gives the same tag, any change gives another), and matches compares an If-None-Match value with the current tag, so that an unchanged programme answers 304 with no body.
 */
import { describe, expect, it } from 'vitest';
import { ProgrammeEtag } from './programme-etag.service.js';

const etag = new ProgrammeEtag();

describe('ProgrammeEtag.forVersion', () => {
  it('gives a strong tag in quotes, the same for the same tenant, version and switches', () => {
    const a = etag.forVersion('t1', 3, ['reaction_time']);
    expect(a).toMatch(/^"[0-9a-f]{32}"$/);
    expect(etag.forVersion('t1', 3, ['reaction_time'])).toBe(a);
  });

  it('gives another tag when the tenant, the version or the switches change, and ignores the order of the switches', () => {
    const base = etag.forVersion('t1', 3, ['reaction_time', 'hazard_scenarios']);
    expect(etag.forVersion('t2', 3, ['reaction_time', 'hazard_scenarios'])).not.toBe(base);
    expect(etag.forVersion('t1', 4, ['reaction_time', 'hazard_scenarios'])).not.toBe(base);
    expect(etag.forVersion('t1', 3, ['reaction_time'])).not.toBe(base);
    expect(etag.forVersion('t1', 3, ['hazard_scenarios', 'reaction_time'])).toBe(base);
  });

  it('holds nothing of the tenant id in the tag, so the tag leaks nothing', () => {
    expect(etag.forVersion('tenant-secret-name', 1, [])).not.toMatch(/tenant|secret|name/);
  });

  it('refuses an empty tenant or a version that is not a whole number above zero', () => {
    expect(() => etag.forVersion('', 1, [])).toThrow();
    expect(() => etag.forVersion('t1', 0, [])).toThrow();
    expect(() => etag.forVersion('t1', 1.5, [])).toThrow();
  });
});

describe('ProgrammeEtag.matches', () => {
  const current = etag.forVersion('t1', 3, []);

  it('is true when the header holds the current tag, also as a weak tag or in a list', () => {
    expect(etag.matches(current, current)).toBe(true);
    expect(etag.matches(`W/${current}`, current)).toBe(true);
    expect(etag.matches(`"old", ${current}`, current)).toBe(true);
  });

  it('is false for another tag, an empty or missing header and a value that is not a tag', () => {
    expect(etag.matches(etag.forVersion('t1', 4, []), current)).toBe(false);
    expect(etag.matches('', current)).toBe(false);
    expect(etag.matches(undefined, current)).toBe(false);
    expect(etag.matches('not a tag', current)).toBe(false);
  });

  it('does not treat a star as a match: the programme is always checked against its own tag', () => {
    expect(etag.matches('*', current)).toBe(false);
  });
});
