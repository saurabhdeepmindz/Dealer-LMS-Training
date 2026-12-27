/**
 * @file    progress-table.probe.ts
 * @module  Tests
 * @story   US-CUS02-004
 * @subtask ST-CUS02-004-BE-13
 * @contract API-PRG-02, API-PRG-04
 * @status  built
 * @since   2026-12-27
 *
 * ProgressTableProbe: resources. The tenant-owned progress table of EPIC-CUS-02 for the tenancy probe.
 * In plain words: gives a probe resource over the progress repository: it plants a row as tenant A, reads it as A, then as tenant B tries to read and to change it. The
 * tenant is the one of the running scope (TenantContext), never an argument. Every refusal text is recorded so the test can check that no text names the other tenant.
 */
import { TenantContext } from '@libs/database';
import { InMemoryProgressRepository } from '@libs/learning';
import type { ProbeResource, ProbeScope, RunAs } from './tenancy-probe.js';

export interface ProgressTableWorld {
  readonly runAs: RunAs;
  readonly resources: ProbeResource[];
  readonly errors: string[];
  readonly repository: InMemoryProgressRepository;
}

const AT = '2026-12-27T10:00:00.000Z';

export function progressTableWorld(repository: InMemoryProgressRepository = new InMemoryProgressRepository()): ProgressTableWorld {
  const context = new TenantContext();
  const runAs: RunAs = (scope: ProbeScope, work) => context.run({ tenantId: scope.tenantId, unitId: scope.unitId }, work);
  const errors: string[] = [];
  const guard = async <T>(work: () => Promise<T>, fallback: T): Promise<T> => {
    try {
      return await work();
    } catch (error) {
      errors.push(error instanceof Error ? error.message : String(error));
      return fallback;
    }
  };
  let n = 0;
  const progress: ProbeResource = {
    name: 'progress',
    async plant(scope) {
      const id = `p-${(n += 1)}`;
      await repository.upsertStep(scope.tenantId, { id, tenant_id: scope.tenantId, customer_id: `cu-${id}`, lesson_id: `l-${id}`, state: 'seen', tip_index: 1, saved_at: AT });
      return id;
    },
    read: (id) => guard(async () => { const rows = await repository.listByCustomer(context.requireTenant(), `cu-${id}`); return rows.length > 0 ? rows : undefined; }, undefined),
    write: (id) => guard(async () => {
      const tenantId = context.requireTenant();
      const found = await repository.findForUpdate(tenantId, `cu-${id}`, `l-${id}`);
      if (!found) return false;
      await repository.upsertStep(tenantId, { id: found.id, tenant_id: tenantId, customer_id: found.customer_id, lesson_id: found.lesson_id, state: 'done', tip_index: found.tip_index, saved_at: AT });
      return true;
    }, false),
    value: async (id) => repository.rows.find((r) => r.id === id)?.state,
  };
  return { runAs, resources: [progress], errors, repository };
}
