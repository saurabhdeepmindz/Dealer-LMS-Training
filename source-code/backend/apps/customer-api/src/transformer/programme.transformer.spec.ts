/**
 * @file    programme.transformer.spec.ts
 * @module  CustomerApi
 * @story   US-CUS03-001
 * @subtask ST-CUS03-001-BE-04
 * @tc      TC-CUS03-001-S06
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: ProgrammeTransformer.toResponse maps the programme to the answer of API-PRG-01 with the platform response mapper so that only the stage id, name, order, minutes, hidden flag and parts leave the server; the programme is cached by version and ETag, so no customer state, secret or personal field of the input ever comes out (S06).
 */
import { describe, expect, it } from 'vitest';
import type { ProgrammeDefinition } from '@libs/learning';
import { ProgrammeResponseDto } from '../dtos/programme/programme-response.dto.js';
import { ProgrammeTransformer } from './programme.transformer.js';

const definition = (): ProgrammeDefinition => ({
  version: 3,
  unlockInOrder: true,
  modules: [],
  stages: [
    { stageId: 's1', name: 'Awareness', order: 1, minutes: 10, hidden: false, parts: [{ partId: 'l1', name: 'Why', order: 1 }] },
    { stageId: 's2', name: 'Education', order: 2, hidden: false, parts: [] },
  ],
});

describe('ProgrammeTransformer.toResponse', () => {
  it('gives the programme in the shape of the contract, wrapped in data, the minutes only where the stage has them', () => {
    const out = new ProgrammeTransformer().toResponse(definition());
    expect(ProgrammeResponseDto.matches(out.data)).toBe(true);
    expect(out.data.stages[0]).toEqual({ stageId: 's1', name: 'Awareness', order: 1, minutes: 10, hidden: false, parts: [{ partId: 'l1', name: 'Why', order: 1 }] });
    expect('minutes' in out.data.stages[1]).toBe(false);
    expect(out.data.version).toBe(3);
    expect(out.data.unlockInOrder).toBe(true);
  });

  it('TC-CUS03-001-S06 a secret, a customer state or a personal field in the input never comes out', () => {
    const dirty = {
      ...definition(),
      customerId: 'c1',
      mobileNumber: '98XXXXXX12',
      token: 'secret-token',
      stages: [{ ...definition().stages[0], state: 'open', percent: 40, mobile: '98XXXXXX12', parts: [{ partId: 'l1', name: 'Why', order: 1, done: true, signingSecret: 'x' }] }],
    } as unknown as ProgrammeDefinition;
    const out = new ProgrammeTransformer().toResponse(dirty);
    const text = JSON.stringify(out);
    expect(text).not.toMatch(/customerId|mobile|token|secret|state|percent|done|98XXXXXX12/);
    expect(ProgrammeResponseDto.matches(out.data)).toBe(true);
  });

  it('TC-CUS03-001-S06 uses the platform response mapper for every stage and part', () => {
    const calls: string[] = [];
    const mapper = { map: (e: Record<string, unknown>, shape: readonly string[] | Record<string, string>) => (calls.push(String(Array.isArray(shape) ? shape.length : 0)), Object.fromEntries((shape as readonly string[]).filter((f) => f in e).map((f) => [f, e[f]]))) };
    new ProgrammeTransformer(mapper as never).toResponse(definition());
    expect(calls.length).toBeGreaterThanOrEqual(1 + 2 + 1);
  });

  it('refuses an input that is not a programme (a missing field, a stage list that is not a list)', () => {
    expect(() => new ProgrammeTransformer().toResponse({ version: 1 } as never)).toThrow();
    expect(() => new ProgrammeTransformer().toResponse(null as never)).toThrow();
  });

  it('keeps the modules that are on as plain names', () => {
    expect(new ProgrammeTransformer().toResponse({ ...definition(), modules: ['reaction_time'] }).data.modules).toEqual(['reaction_time']);
  });
});
