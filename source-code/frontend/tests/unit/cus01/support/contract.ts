/**
 * @file    contract.ts
 * @module  Frontend
 * @story   US-CUS01-007
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: reads the customer contract (customer.v1.json) so a test can check that a screen calls an address, a method and the
 * parameters that the contract lists.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

interface Operation {
  readonly 'x-contract-id'?: string;
  readonly parameters?: ReadonlyArray<{ name?: string; in?: string; required?: boolean; $ref?: string }>;
  readonly requestBody?: { content?: { 'application/json'?: { schema?: { properties?: Record<string, unknown>; required?: string[] } } } };
  readonly responses?: Record<string, unknown>;
  readonly security?: unknown[];
}

const spec = JSON.parse(readFileSync(fileURLToPath(new URL('../../../../../../docs/openapi/customer.v1.json', import.meta.url)), 'utf8')) as { paths: Record<string, Record<string, Operation>>; components?: { schemas?: Record<string, { properties?: Record<string, unknown> }> } };

/** The operation of the contract for an address and a method, or undefined when the contract has none. */
export function operation(path: string, method: string): Operation | undefined {
  return spec.paths[path]?.[method.toLowerCase()];
}

/** The names of the query parameters of an operation. */
export function queryNames(op: Operation | undefined): string[] {
  return (op?.parameters ?? []).filter((p) => p.in === 'query').map((p) => String(p.name));
}

/** The names of the body properties of an operation. */
export function bodyNames(op: Operation | undefined): string[] {
  const schema = op?.requestBody?.content?.['application/json']?.schema as { properties?: Record<string, unknown>; $ref?: string } | undefined;
  const ref = schema?.$ref?.split('/').pop();
  return Object.keys(schema?.properties ?? (ref ? spec.components?.schemas?.[ref]?.properties : undefined) ?? {});
}
