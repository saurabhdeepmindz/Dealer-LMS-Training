/**
 * @file    require-permission.decorator.spec.ts
 * @module  Security
 * @story   US-PLT01-001
 * @subtask ST-PLT01-001-BE-06
 * @tc      TC-PLT01-001-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a route says which permission it needs with one line; the guard reads the same line.
 */
import 'reflect-metadata';
import { describe, expect, it } from 'vitest';
import { RequirePermission } from './require-permission.decorator.js';

@RequirePermission('course.read')
class Courses {
  @RequirePermission('course.write')
  update() {}
  list() {}
}

class Plain {
  open() {}
}

describe('RequirePermission', () => {
  it('records the permission of a route', () => {
    expect(RequirePermission.forRoute(Courses.prototype.update, Courses)).toBe('course.write');
  });

  it('falls back to the permission of the controller when the route has none', () => {
    expect(RequirePermission.forRoute(Courses.prototype.list, Courses)).toBe('course.read');
  });

  it('gives undefined for a route with no declared permission (the guard then refuses: closed by default)', () => {
    expect(RequirePermission.forRoute(Plain.prototype.open, Plain)).toBeUndefined();
  });

  it('refuses an empty or non-text permission name when the route is declared', () => {
    expect(() => RequirePermission('')).toThrow();
    expect(() => RequirePermission(undefined as unknown as string)).toThrow();
    expect(() => RequirePermission('has space')).toThrow();
  });
});
