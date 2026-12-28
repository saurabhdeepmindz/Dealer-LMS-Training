/**
 * @file    assistant.rbac.ts
 * @module  Assistant
 * @story   US-CUS04-001
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: The assistant routes built in this sprint with their permission, and the roles to check: allowed for the customer role, refused for every other role and for no rights.
 */
import type { RbacAction, RbacRole } from './rbac-matrix.js';

const USE = 'customer.assistant.use';

export class AssistantRbacEntries {
  register(): { readonly actions: readonly RbacAction[]; readonly roles: readonly RbacRole[] } {
    return {
      actions: [{ name: 'API-AST-01 POST assistant/window', permission: USE }, { name: 'API-AST-02 GET assistant/questions', permission: USE }, { name: 'API-AST-06 GET assistant/messages', permission: USE }, { name: 'API-AST-03 POST assistant/ask/text', permission: USE }, { name: 'API-AST-04 POST assistant/ask/speech', permission: USE }],
      roles: [
        { name: 'customer', permissions: [USE] },
        { name: 'dealer-viewer', permissions: ['customer.progress.save'] },
        { name: 'tenant-admin', permissions: ['tenant.certificates.list'] },
        { name: 'no-rights', permissions: [] },
      ],
    };
  }
}
