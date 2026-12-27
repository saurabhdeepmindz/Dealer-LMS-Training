/**
 * @file    tenant-settings.port.spec.ts
 * @module  Identity
 * @story   US-CUS01-001
 * @subtask ST-CUS01-001-BE-10
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the contract of the tenant settings port is two shapes: the look (names, logo, languages) and the session times (idle, notice, longest).
 */
import { describe, expect, it } from 'vitest';
import { isSessionTimes, isTenantLook } from './tenant-settings.port.js';

const look = { programmeName: 'Safe Rider', logo: 'logo.png', assistantName: 'Asha', assistantLabel: 'Your guide', languages: ['en', 'hi'] };
const times = { idleSeconds: 90, noticeSeconds: 20, absoluteSeconds: 28800 };

describe('TenantSettingsPort contract', () => {
  it('accepts a full look and refuses one with a missing name, logo or language list', () => {
    expect(isTenantLook(look)).toBe(true);
    for (const bad of [null, {}, { ...look, programmeName: '' }, { ...look, logo: 3 }, { ...look, languages: [] }, { ...look, languages: ['en', ''] }, { ...look, assistantLabel: undefined }]) {
      expect(isTenantLook(bad)).toBe(false);
    }
  });

  it('accepts session times where the notice is shorter than the idle time, and refuses the rest', () => {
    expect(isSessionTimes(times)).toBe(true);
    for (const bad of [null, {}, { ...times, idleSeconds: 0 }, { ...times, noticeSeconds: 90 }, { ...times, absoluteSeconds: 1.5 }, { ...times, idleSeconds: '90' }]) {
      expect(isSessionTimes(bad)).toBe(false);
    }
  });
});
