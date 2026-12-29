/**
 * @file    parents.world.ts
 * @module  Integration tests
 * @story   DEF-PLT-013
 * @since   2026-12-30
 *
 * In plain words: since the tables have foreign keys, a test row needs real parents. This makes the synthetic customer,
 * registration and quiz attempt a row points at, in the row's tenant, on the reading connection (so it is not counted
 * among the statements of the repository under test).
 */
import { randomUUID } from 'node:crypto';
import type { RepoWorld } from './repo.world.js';

export interface Refs {
  readonly customer_id?: unknown;
  readonly registration_id?: unknown;
  readonly attempt_id?: unknown;
}

const AT = '2026-12-29T10:00:00.000Z';
const hex = () => randomUUID().replaceAll('-', '').padEnd(64, '0');

async function add(world: RepoWorld, tenantId: string, table: string, row: Record<string, unknown>): Promise<void> {
  const columns = Object.keys(row);
  await world.read(tenantId, `insert into ${table} (${columns.join(', ')}) values (${columns.map(() => '?').join(', ')}) on conflict (id) do nothing returning 1`, Object.values(row));
}

export async function parents(world: RepoWorld, tenantId: string, refs: Refs): Promise<void> {
  const customer = (id: unknown) =>
    add(world, tenantId, 'customer', { id, tenant_id: tenantId, customer_code: randomUUID(), dealer_id: randomUUID(), name_encrypted: 'synthetic', mobile_encrypted: 'synthetic', mobile_hash: hex(), language: 'en', created_at: AT });
  if (typeof refs.customer_id === 'string') await customer(refs.customer_id);
  if (typeof refs.registration_id === 'string') {
    await add(world, tenantId, 'registration', { id: refs.registration_id, tenant_id: tenantId, handle_hash: hex(), dealer_id: randomUUID(), device_kind: 'phone', language: 'en', name_encrypted: 'synthetic', mobile_encrypted: 'synthetic', mobile_hash: hex(), status: 'used', created_at: AT });
  }
  if (typeof refs.attempt_id === 'string') {
    const owner = randomUUID();
    await customer(owner);
    await add(world, tenantId, 'quiz_attempt', { id: refs.attempt_id, tenant_id: tenantId, customer_id: owner, status: 'closed', question_count: 1, pass_mark_pct: 70, language: 'en', started_at: AT });
  }
}

const WRITES = new Set(['insert', 'insertChoices', 'insertDrawn', 'insertMany', 'upsert', 'upsertStep', 'markUsed', 'attachToCustomer']);

/** The repository, with the parents of every row of its own tenant made before it writes. */
export function withParents<T extends object>(world: RepoWorld, repository: T): T {
  return new Proxy(repository, {
    get(target, name) {
      const value = Reflect.get(target, name) as unknown;
      if (typeof value !== 'function' || !WRITES.has(String(name))) return value;
      return async (tenantId: string, ...rest: unknown[]) => {
        for (const row of rest.flat()) {
          if (row && typeof row === 'object' && (row as { tenant_id?: unknown }).tenant_id === tenantId) await parents(world, tenantId, row as Refs);
        }
        if (name === 'markUsed' || name === 'attachToCustomer') await parents(world, tenantId, { customer_id: rest[1] });
        return (value as (...args: unknown[]) => unknown).call(target, tenantId, ...rest);
      };
    },
  });
}
