/**
 * @file    form-resolver.ts
 * @module  Frontend
 * @fix     DEF-CUS-038
 * @status  built
 * @since   2027-01-01
 *
 * In plain words: lets a form of react-hook-form check its fields with a schema of the application. Each field message is the key
 * of the text of the screen.
 */
import type { FieldErrors, FieldValues, Resolver } from 'react-hook-form';

export type SchemaAnswer<V> =
  | { readonly ok: true; readonly value: V }
  | { readonly ok: false; readonly fields: Readonly<Partial<Record<string, { readonly key: string }>>> };

export function formResolver<In extends FieldValues, Out>(check: (values: In) => SchemaAnswer<Out>): Resolver<In, unknown, Out> {
  return async (values) => {
    const answer = check(values as In);
    if (answer.ok) return { values: answer.value, errors: {} };
    const errors = Object.fromEntries(Object.entries(answer.fields).map(([name, problem]) => [name, { type: 'schema', message: problem?.key }]));
    return { values: {}, errors: errors as FieldErrors<In> };
  };
}
