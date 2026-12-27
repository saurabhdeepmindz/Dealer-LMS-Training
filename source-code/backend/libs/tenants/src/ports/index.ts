/**
 * @file    index.ts
 * @module  Tenants
 * @story   US-PLT02-003
 * @subtask ST-PLT02-003-BE-07
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the ports folder of the tenants library: the resolver port, its contract checks and its stand-in.
 */
export { TENANT_STATUSES, isResolvedTenant, isTenantStatus } from './tenant-resolver.port.js';
export type { ResolvedTenant, TenantResolverPort, TenantStatus } from './tenant-resolver.port.js';
export { InMemoryTenantResolver } from './tenant-resolver.fakes.js';
export type { SeededTenant } from './tenant-resolver.fakes.js';
