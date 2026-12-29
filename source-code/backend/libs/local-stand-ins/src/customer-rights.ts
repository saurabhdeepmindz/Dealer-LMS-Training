/**
 * @file    customer-rights.ts
 * @module  LocalStandIns
 * @fix     DEF-PLT-001
 *
 * In plain words: the rights of a signed-in customer in a local run. A customer is new at every registration, so the rights
 * follow the tenant: a user of a local tenant gets the list the application names, and a user of another tenant gets none.
 * Only customer tokens reach the customer API. Reach it through localStandIn.
 */
import { RolePermissionReaderPort } from '@libs/security';

export class LocalCustomerRights extends RolePermissionReaderPort {
  constructor(private readonly tenantIds: readonly string[] = [], private readonly permissions: readonly string[] = []) {
    super();
  }

  override async read(tenantId: string, _userId: string): Promise<readonly string[]> {
    return this.tenantIds.includes(tenantId) ? [...this.permissions] : [];
  }
}
