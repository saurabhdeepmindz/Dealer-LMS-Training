/**
 * @file    tenant-lister.ts
 * @module  LocalStandIns
 * @fix     DEF-PLT-001
 *
 * In plain words: the list of tenants the scheduled jobs walk, until the tenant register (EPIC-TNT-01) exists. Reach it through localStandIn.
 */
export class LocalTenantLister {
  constructor(private readonly ids: readonly string[] = []) {}

  async listTenantIds(): Promise<string[]> {
    return [...this.ids];
  }
}
