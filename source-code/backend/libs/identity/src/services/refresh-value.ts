/**
 * @file    refresh-value.ts
 * @module  Identity
 * @fix     DEF-PLT-010
 *
 * In plain words: a refresh value is `<tenant id>.<random part>`. The tenant part comes from the caller and is not trusted:
 * it only says in which tenant to look for the session row, whose stored hash is of the whole value.
 */
import { PLATFORM_TENANT_ID } from '@libs/database';

const VALUE = /^([0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})\.[A-Za-z0-9_-]{32,256}$/;

export function tenantOfRefreshValue(value: string): string | undefined {
  const tenantId = VALUE.exec(value)?.[1];
  return tenantId === PLATFORM_TENANT_ID ? undefined : tenantId;
}
