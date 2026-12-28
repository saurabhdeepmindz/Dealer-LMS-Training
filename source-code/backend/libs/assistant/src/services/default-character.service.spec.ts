/**
 * @file    default-character.service.spec.ts
 * @module  Assistant
 * @story   US-CUS04-001
 * @subtask ST-CUS04-001-BE-06
 * @tc      supporting (US-CUS04-001)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: a tenant with no character of its own is given the default friendly character, Mitra, always with the label AI assistant.
 */
import { describe, expect, it } from 'vitest';
import { DefaultCharacter } from './default-character.service.js';

describe('DefaultCharacter.forTenant', () => {
  it('gives Mitra with the label AI assistant and says it is the default', () => {
    expect(new DefaultCharacter().forTenant()).toEqual({ name: 'Mitra', pictureAddress: null, label: 'AI assistant', isDefaultCharacter: true });
  });

  it('gives a new value each time, so one caller cannot change another answer', () => {
    const d = new DefaultCharacter();
    expect(d.forTenant()).not.toBe(d.forTenant());
  });
});
