/**
 * @file    search-param.ts
 * @module  Frontend
 * @story   US-CUS01-007
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: a value of the address can come as one text, as a list (the same name twice) or not at all. The routes ask for one
 * text, and take the first when there is a list.
 */
export function one(value: string | string[] | undefined): string | undefined {
  const first = Array.isArray(value) ? value[0] : value;
  return typeof first === 'string' ? first : undefined;
}
