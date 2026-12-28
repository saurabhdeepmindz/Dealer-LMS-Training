/**
 * @file    assistant-window-request.dto.spec.ts
 * @module  Assistant
 * @story   US-CUS04-001
 * @subtask ST-CUS04-001-BE-02
 * @tc      supporting (US-CUS04-001)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the request of API-AST-01 takes a language of en or hi and an Idempotency-Key of 16 to 64 characters, and nothing else.
 */
import { describe, expect, it } from 'vitest';
import { StrictValidationPipe } from '@libs/core';
import { AssistantWindowRequestDto } from './assistant-window-request.dto.js';

const body = new StrictValidationPipe(AssistantWindowRequestDto.schemas);
const key = new StrictValidationPipe(AssistantWindowRequestDto.keySchemas);
const fields = (run: () => unknown): string[] => {
  try { run(); } catch (e) { return ((e as { fields: { field: string }[] }).fields ?? []).map((f) => f.field); }
  return [];
};

describe('AssistantWindowRequestDto', () => {
  it('accepts no field, en and hi', () => {
    for (const v of [{}, { language: 'en' }, { language: 'hi' }]) expect(body.transform(v, { type: 'body' })).toEqual(v);
  });

  it('refuses another language and every field that is not listed, by name', () => {
    expect(fields(() => body.transform({ language: 'fr' }, { type: 'body' }))).toEqual(['language']);
    for (const extra of ['tenantId', 'customerId', 'dealerId']) expect(fields(() => body.transform({ [extra]: 't2' }, { type: 'body' }))).toEqual([extra]);
  });

  it('takes a key of 16 to 64 characters and refuses a missing, short, long or spaced one', () => {
    const check = (v: unknown) => fields(() => key.transform(v, { type: 'param', data: 'idempotencyKey' }));
    expect([check('a'.repeat(16)), check('a'.repeat(64))]).toEqual([[], []]);
    for (const v of [undefined, 'a'.repeat(15), 'a'.repeat(65), 'has space 1234567']) expect(check(v), String(v)).toEqual(['idempotencyKey']);
  });
});
