/**
 * @file    assistant-settings.port.spec.ts
 * @module  Assistant
 * @story   US-CUS04-001
 * @subtask ST-CUS04-001-BE-08
 * @tc      supporting (US-CUS04-001)
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the contract every source of assistant settings must keep: one tenant gets only its own settings, and a tenant with none is told so.
 */
import { describe, expect, it } from 'vitest';
import { SettingsMissingException } from '../errors/settings-missing.exception.js';
import { InMemoryAssistantSettings } from './assistant-settings.fakes.js';
import type { AssistantSettingsPort } from './assistant-settings.port.js';

const build = (): { port: AssistantSettingsPort } => {
  const fake = new InMemoryAssistantSettings();
  fake.seed('t1', { name: 'Asha', suggestedButtons: 4 });
  fake.seed('t2', { name: 'Other' });
  return { port: fake };
};

describe('the contract of AssistantSettingsPort', () => {
  it('gives the settings of the tenant asked for', async () => {
    await expect(build().port.read('t1')).resolves.toEqual({ name: 'Asha', suggestedButtons: 4 });
    await expect(build().port.read('t2')).resolves.toEqual({ name: 'Other' });
  });

  it('refuses with SettingsMissingException for a tenant with none', async () => {
    await expect(build().port.read('t3')).rejects.toBeInstanceOf(SettingsMissingException);
  });
});
