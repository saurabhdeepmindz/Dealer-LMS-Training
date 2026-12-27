/**
 * @file    audit-context-builder.service.spec.ts
 * @module  Audit
 * @story   US-PLT01-012
 * @subtask ST-PLT01-012-BE-02
 * @tc      TC-PLT01-012-S02
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: who did it and in which tenant come from the verified caller of the request (never from the body, query or
 * headers); an explicit value given by the code of the platform (a sign-in that failed has no caller) is used as given.
 */
import { describe, expect, it } from 'vitest';
import { AuditContextBuilder } from './audit-context-builder.service.js';

const builder = new AuditContextBuilder();

describe('AuditContextBuilder.fromRequest', () => {
  it('takes who, tenant and unit from the verified caller', () => {
    expect(builder.fromRequest({ caller: { userId: 'u-1', tenantId: 't-1', unitId: 'unit-1' } })).toEqual({ actorId: 'u-1', tenantId: 't-1', unitId: 'unit-1' });
  });

  it('leaves the unit out when the caller has none', () => {
    expect(builder.fromRequest({ caller: { userId: 'u-1', tenantId: 't-1' } })).toEqual({ actorId: 'u-1', tenantId: 't-1' });
  });

  it('never reads the body, query, params or headers for who or tenant', () => {
    const ctx = builder.fromRequest({
      caller: { userId: 'u-1', tenantId: 't-1' }, body: { tenantId: 't-evil', actorId: 'x' }, query: { tenantId: 't-evil' }, params: { tenantId: 't-evil' }, headers: { 'x-tenant-id': 't-evil', 'x-user-id': 'x' },
    } as never);
    expect(ctx).toEqual({ actorId: 'u-1', tenantId: 't-1' });
  });

  it('uses explicit values given by the platform code when there is no caller (failed sign-in, system action)', () => {
    expect(builder.fromRequest(undefined, { actorId: 'anonymous', tenantId: 't-1' })).toEqual({ actorId: 'anonymous', tenantId: 't-1' });
    expect(builder.fromRequest({}, { actorId: 'system', tenantId: 't-1', unitId: 'unit-2' })).toEqual({ actorId: 'system', tenantId: 't-1', unitId: 'unit-2' });
  });

  it('lets explicit values win over the caller (an administrator acting for a tenant they were given)', () => {
    expect(builder.fromRequest({ caller: { userId: 'u-1', tenantId: 't-1' } }, { actorId: 'admin-1' })).toEqual({ actorId: 'admin-1', tenantId: 't-1' });
  });

  it('refuses when there is neither a verified caller nor explicit who and tenant', () => {
    expect(() => builder.fromRequest(undefined)).toThrow(/who/);
    expect(() => builder.fromRequest({ caller: { userId: '', tenantId: 't-1' } })).toThrow(/who/);
    expect(() => builder.fromRequest({ caller: { userId: 'u-1' } as never })).toThrow(/tenant/);
    expect(() => builder.fromRequest(undefined, { actorId: 'a' })).toThrow(/tenant/);
  });
});
