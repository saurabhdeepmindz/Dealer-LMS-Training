/**
 * @file    base.model.spec.ts
 * @module  Database
 * @story   US-PLT01-001
 * @subtask ST-PLT01-001-BE-10
 * @tc      TC-PLT01-001-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: every query built from a model carries the tenant (and unit) condition, and every insert takes the tenant from the request scope.
 */
import { describe, expect, it } from 'vitest';
import { BaseModel } from './base.model.js';
import { TenantContext } from '../tenant-context.js';

const ctx = new TenantContext();

class Query {
  readonly conditions: [string, unknown][] = [];
  where(column: string, value: unknown): this {
    this.conditions.push([column, value]);
    return this;
  }
}

class Course extends BaseModel {}
class Lesson extends BaseModel {
  static override readonly unitColumn: string | null = 'unit_id';
}

describe('BaseModel.forTenant', () => {
  it('adds the tenant condition to the query', () => {
    const q = ctx.run({ tenantId: 't-1' }, () => Course.forTenant(new Query()));
    expect(q.conditions).toEqual([['tenant_id', 't-1']]);
  });

  it('adds the unit condition too when the table has a unit column and the caller has a unit', () => {
    const q = ctx.run({ tenantId: 't-1', unitId: 'unit-7' }, () => Lesson.forTenant(new Query()));
    expect(q.conditions).toEqual([['tenant_id', 't-1'], ['unit_id', 'unit-7']]);
  });

  it('does not add a unit condition to a table that has no unit column', () => {
    const q = ctx.run({ tenantId: 't-1', unitId: 'unit-7' }, () => Course.forTenant(new Query()));
    expect(q.conditions).toEqual([['tenant_id', 't-1']]);
  });

  it('refuses to build a query outside a request (no tenant, no query)', () => {
    expect(() => Course.forTenant(new Query())).toThrow();
  });

  it('takes the tenant from the request scope and not from anything the client can pass', () => {
    const a = ctx.run({ tenantId: 't-a' }, () => Course.forTenant(new Query()));
    const b = ctx.run({ tenantId: 't-b' }, () => Course.forTenant(new Query()));
    expect(a.conditions[0][1]).toBe('t-a');
    expect(b.conditions[0][1]).toBe('t-b');
  });
});

describe('BaseModel.$beforeInsert', () => {
  it('sets tenant_id (and unit_id when the table has one) from the scope', () => {
    const row = new Lesson();
    ctx.run({ tenantId: 't-1', unitId: 'unit-7' }, () => row.$beforeInsert());
    expect(row.tenant_id).toBe('t-1');
    expect(row.unit_id).toBe('unit-7');
  });

  it('refuses a row that names another tenant than the scope (no write into another tenant)', () => {
    const row = new Course();
    row.tenant_id = 't-other';
    expect(() => ctx.run({ tenantId: 't-1' }, () => row.$beforeInsert())).toThrow();
  });

  it('accepts a row that already names the same tenant', () => {
    const row = new Course();
    row.tenant_id = 't-1';
    expect(() => ctx.run({ tenantId: 't-1' }, () => row.$beforeInsert())).not.toThrow();
  });

  it('refuses to insert outside a request', () => {
    expect(() => new Course().$beforeInsert()).toThrow();
  });
});
