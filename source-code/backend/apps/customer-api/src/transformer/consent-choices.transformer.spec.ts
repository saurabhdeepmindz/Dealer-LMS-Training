/**
 * @file    consent-choices.transformer.spec.ts
 * @module  CustomerApi
 * @story   US-CUS01-002
 * @subtask ST-CUS01-002-BE-05
 * @tc      TC-CUS01-002-S04
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the answer holds only the three flags of the choices in force; a consent record, an owner id or a secret in the input never comes out.
 */
import { describe, expect, it } from 'vitest';
import { ConsentChoicesTransformer } from './consent-choices.transformer.js';
import type { ConsentState } from './consent-choices.transformer.js';

describe('ConsentChoicesTransformer.toResponse', () => {
  it('answers the choices now in force', () => {
    expect(new ConsentChoicesTransformer().toResponse({ learningRecord: true, messages: false, improveLessons: true })).toEqual({
      data: { consent: { learningRecord: true, messages: false, improveLessons: true } },
    });
  });

  it('S04 leaves out the consent record fields, the owner, the notice and the times, and every secret', () => {
    const dirty = {
      learningRecord: true, messages: true, improveLessons: false,
      id: 'c1', customer_id: 'cu1', registration_id: 'r1', notice_version: 'v1', changed_at: '2026-12-27T10:00:00.000Z', token: 'secret-token', mobileNumber: '9876543210',
    } as unknown as ConsentState;
    const text = JSON.stringify(new ConsentChoicesTransformer().toResponse(dirty));
    expect(text).not.toMatch(/cu1|r1|"id"|notice_version|changed_at|secret-token|9876543210/);
    expect(Object.keys(JSON.parse(text).data.consent).sort()).toEqual(['improveLessons', 'learningRecord', 'messages']);
  });
});
