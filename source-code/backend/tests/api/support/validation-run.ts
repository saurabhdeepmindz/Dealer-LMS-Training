/**
 * @file    validation-run.ts
 * @module  Tests
 * @story   DEF-PLT-003
 *
 * In plain words: runs one input through the validation pipe and returns what the caller would be told.
 */
import { StrictValidationPipe, ValidationFailedException } from '@libs/core';
import type { PipeSchemas } from '@libs/core';

export interface Case {
  readonly type: 'body' | 'query' | 'param';
  readonly field?: string;
  /** JSON text, so that names such as __proto__ reach the pipe as own properties. */
  readonly input: string;
}

export function answer(schemas: PipeSchemas, one: Case): string {
  try {
    const out = new StrictValidationPipe(schemas).transform(JSON.parse(one.input), { type: one.type, data: one.field });
    return `accepted ${JSON.stringify(out)}`;
  } catch (error) {
    if (!(error instanceof ValidationFailedException)) return `crashed ${(error as Error).name}`;
    const body = error.toBody('r');
    return `refused ${error.status} ${body.code} ${body.message} ${JSON.stringify(body.fields)}`;
  }
}
