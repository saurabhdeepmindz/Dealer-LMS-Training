/**
 * @file    sort-filter-whitelist.service.spec.ts
 * @module  Core
 * @story   US-PLT01-002
 * @subtask ST-PLT01-002-BE-02
 * @tc      TC-PLT01-002-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a sort or filter name that is not on the list of the endpoint is refused with the standard 422; only a listed name
 * comes back, so a name can never be built into a query by the caller.
 */
import { describe, expect, it } from 'vitest';
import { ValidationFailedException } from '../errors/validation-failed.exception.js';
import { SortFilterWhitelist } from './sort-filter-whitelist.service.js';

const list = new SortFilterWhitelist({ sorts: ['createdAt', 'name'], filters: ['status', 'unitId'] });

describe('SortFilterWhitelist', () => {
  it('returns a listed sort name and the direction (ascending when none is given)', () => {
    expect(list.assertSort('name')).toEqual({ name: 'name', direction: 'asc' });
    expect(list.assertSort('createdAt', 'desc')).toEqual({ name: 'createdAt', direction: 'desc' });
  });

  it('returns a listed filter name', () => {
    expect(list.assertFilter('status')).toBe('status');
  });

  it.each(['password', 'Name', 'name ', 'name;drop table x', 'name--', '', 'constructor', '__proto__', 'toString', 'name desc, id'])(
    'refuses the sort name %j',
    (bad) => {
      expect(() => list.assertSort(bad)).toThrow(ValidationFailedException);
    },
  );

  it.each(['role', 'STATUS', "status' or '1'='1", 'hasOwnProperty', '__proto__'])('refuses the filter name %j', (bad) => {
    expect(() => list.assertFilter(bad)).toThrow(ValidationFailedException);
  });

  it('refuses something that is not text (a number, a list, an object, nothing)', () => {
    for (const bad of [1, ['name'], { toString: () => 'name' }, null, undefined]) {
      expect(() => list.assertSort(bad as never)).toThrow(ValidationFailedException);
      expect(() => list.assertFilter(bad as never)).toThrow(ValidationFailedException);
    }
  });

  it('refuses a direction that is not asc or desc', () => {
    expect(() => list.assertSort('name', 'sideways' as never)).toThrow(ValidationFailedException);
    expect(() => list.assertSort('name', 'asc; drop' as never)).toThrow(ValidationFailedException);
  });

  it('names the field in the refusal and never repeats the value that was sent', () => {
    try {
      list.assertSort('<script>x</script>');
      expect.unreachable();
    } catch (e) {
      const body = (e as ValidationFailedException).toBody('r');
      expect(body.fields[0]?.field).toBe('sort');
      expect(JSON.stringify(body)).not.toContain('script');
    }
    try {
      list.assertFilter('nope');
      expect.unreachable();
    } catch (e) {
      expect((e as ValidationFailedException).fields[0]?.field).toBe('filter');
    }
  });

  it('does not change when the caller changes the lists after construction', () => {
    const sorts = ['name'];
    const w = new SortFilterWhitelist({ sorts, filters: [] });
    sorts.push('password');
    expect(() => w.assertSort('password')).toThrow(ValidationFailedException);
  });

  it('refuses a list with an odd name (it must be a plain column word) and an empty sort list is allowed', () => {
    expect(() => new SortFilterWhitelist({ sorts: ['name; x'], filters: [] })).toThrow();
    expect(() => new SortFilterWhitelist({ sorts: [], filters: [] })).not.toThrow();
  });
});
