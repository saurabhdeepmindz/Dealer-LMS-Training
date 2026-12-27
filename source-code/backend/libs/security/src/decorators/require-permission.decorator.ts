/**
 * @file    require-permission.decorator.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/decorators/require-permission.decorator.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-001-BE-06
 * @story   US-PLT01-001
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * RequirePermission: forRoute. Guarded request: who may do what, and one tenant never sees another. In plain words: Put it on every controller method that is not public.
 */

import { SetMetadata } from '@nestjs/common';

const REQUIRE_PERMISSION_KEY = 'plt01:require-permission';
const PERMISSION_NAME = /^[A-Za-z0-9][A-Za-z0-9._:-]*$/;

/**
 * RequirePermission: forRoute. Guarded request: who may do what, and one tenant never sees another.
 * In plain words: Put it on every controller method that is not public.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-001 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-001-BE-06
 * @story    US-PLT01-001
 * @subtask  ST-PLT01-001-BE-06
 * @contract none
 * @ac       AC-US-PLT01-001-03
 * @dependencies none (framework only)
 */
/** Route decorator: `@RequirePermission('course.write')`; RouteGuard reads it with `RequirePermission.forRoute`. */
export function RequirePermission(permission: string): MethodDecorator & ClassDecorator {
  if (typeof permission !== 'string' || !PERMISSION_NAME.test(permission)) {
    throw new Error('RequirePermission needs a permission name of letters, digits, dot, colon, dash or underscore');
  }
  return SetMetadata(REQUIRE_PERMISSION_KEY, permission);
}

/** The permission a route needs: its own, else the one of its controller, else undefined. */
RequirePermission.forRoute = (handler: object, controller: object): string | undefined => {
  const own = Reflect.getMetadata(REQUIRE_PERMISSION_KEY, handler) ?? Reflect.getMetadata(REQUIRE_PERMISSION_KEY, controller);
  return typeof own === 'string' ? own : undefined;
};
