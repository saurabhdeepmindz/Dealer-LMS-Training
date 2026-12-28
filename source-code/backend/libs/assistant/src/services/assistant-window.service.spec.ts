/**
 * @file    assistant-window.service.spec.ts
 * @module  Assistant
 * @story   US-CUS04-001
 * @subtask ST-CUS04-001-BE-05
 * @tc      TC-CUS04-001-J01, J02, J03, J04, J05, J06, S02
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the conversation window holds the tenant assistant, the welcome in the customer language, the first chosen questions that have a video and the limits, all of the tenant in context only.
 */
import { describe, expect, it } from 'vitest';
import { TenantContext } from '@libs/database';
import { InMemoryApprovedQuestions } from '../ports/approved-question-source.fakes.js';
import { InMemoryAssistantSettings } from '../ports/assistant-settings.fakes.js';
import { AssistantWindowService } from './assistant-window.service.js';

const q = (chipId: string, n: number, language: 'en' | 'hi' = 'en') => ({ chipId, language, text: `Question ${chipId}`, topic: 'Helmet', published: true, hasVideo: true, chosenOrder: n });

const world = (savedLanguage?: 'en' | 'hi') => {
  const tenant = new TenantContext();
  const settings = new InMemoryAssistantSettings();
  const questions = new InMemoryApprovedQuestions();
  const events: Array<[string, unknown]> = [];
  questions.seed('t1', [...Array.from({ length: 10 }, (_, i) => q(`a${i}`, i)), q('h1', 1, 'hi')]);
  questions.seed('t2', [q('other', 1)]);
  const service = new AssistantWindowService({ tenant, settings, questions, events: { emit: (k, d) => void events.push([k, d]) }, savedLanguage: async () => savedLanguage });
  const open = (tenantId = 't1', input: object = {}) => tenant.run({ tenantId }, () => service.open({ customerId: 'c1', ...input }));
  return { tenant, settings, questions, events, service, open };
};

describe('TC-CUS04-001-J01 the window is opened', () => {
  it('holds the assistant, the welcome, the questions and the limits', async () => {
    const w = world();
    w.settings.seed('t1', {});
    const out = await w.open();
    expect(Object.keys(out)).toEqual(['assistant', 'welcome', 'suggested', 'suggestedButtons', 'moreCount', 'limits']);
    expect(out.welcome).toEqual({ text: 'Hello! I am Mitra. Ask me about safe riding.', language: 'en' });
    expect(out.suggested[0]).toEqual({ chipId: 'a0', text: 'Question a0' });
    expect(out.limits.maxChars).toBe(300);
  });

  it('speaks the language asked for, else the saved one', async () => {
    const w = world('hi');
    w.settings.seed('t1', {});
    expect((await w.open()).welcome.language).toBe('hi');
    expect((await w.open()).suggested.map((s) => s.chipId)).toEqual(['h1']);
    expect((await w.open('t1', { language: 'en' })).welcome.language).toBe('en');
  });
});

describe('TC-CUS04-001-J02, J03, J05, J06 the character', () => {
  it('shows the default friendly character when the tenant has supplied none', async () => {
    const w = world();
    w.settings.seed('t1', {});
    expect((await w.open()).assistant).toEqual({ name: 'Mitra', pictureAddress: null, label: 'AI assistant', isDefaultCharacter: true });
  });

  it('shows the tenant look, always labelled AI assistant', async () => {
    const w = world();
    w.settings.seed('t1', { name: 'Asha', pictureAddress: '/a/asha.png', welcome: { en: 'Welcome.' } });
    const out = await w.open();
    expect(out.assistant).toEqual({ name: 'Asha', pictureAddress: '/a/asha.png', label: 'AI assistant', isDefaultCharacter: false });
    expect(out.welcome.text).toBe('Welcome.');
  });

  it('changes only the character when the tenant swaps it: questions and limits stay', async () => {
    const w = world();
    w.settings.seed('t1', { name: 'Asha' });
    const before = await w.open();
    w.settings.seed('t1', { name: 'Ravi' });
    const after = await w.open();
    expect(after.assistant.name).toBe('Ravi');
    expect([after.suggested, after.limits, after.moreCount]).toEqual([before.suggested, before.limits, before.moreCount]);
  });
});

describe('TC-CUS04-001-J04 the number of buttons', () => {
  it('is 6 by default, the tenant number within 3 to 8, and tells how many more there are', async () => {
    const w = world();
    for (const [set, shown] of [[undefined, 6], [4, 4], [1, 3], [20, 8], [2.5, 6]] as const) {
      w.settings.seed('t1', set === undefined ? {} : { suggestedButtons: set });
      const out = await w.open();
      expect([out.suggested.length, out.suggestedButtons, out.moreCount], String(set)).toEqual([shown, shown, 10 - shown]);
    }
  });
});

describe('TC-CUS04-001-S02 another tenant', () => {
  it('is never read: the tenant comes from the context, whatever the input says', async () => {
    const w = world();
    w.settings.seed('t1', {});
    w.settings.seed('t2', { name: 'Secret' });
    const out = await w.open('t1', { tenantId: 't2' });
    expect(JSON.stringify(out)).not.toMatch(/Secret|other/);
  });

  it('refuses with no tenant in context', async () => {
    await expect(world().service.open({ customerId: 'c1' })).rejects.toThrow();
  });
});

describe('settings that are missing or cannot be read', () => {
  it('uses the defaults and raises the alarm when there are none', async () => {
    const w = world();
    expect((await w.open()).assistant.name).toBe('Mitra');
    expect(w.events).toEqual([['assistant_settings_missing', { tenant: 't1' }]]);
  });

  it('does not hide another failure behind the defaults', async () => {
    const w = world();
    w.settings.failNext(new Error('down'));
    await expect(w.open()).rejects.toThrow('down');
    expect(w.events).toEqual([]);
  });

  it('fails when the questions cannot be read', async () => {
    const w = world();
    w.settings.seed('t1', {});
    w.questions.failNext(new Error('down'));
    await expect(w.open()).rejects.toThrow('down');
  });
});

describe('firstButtonIds', () => {
  it('names the questions on the first buttons of the tenant in context', async () => {
    const w = world();
    w.settings.seed('t1', { suggestedButtons: 3 });
    await expect(w.tenant.run({ tenantId: 't1' }, () => w.service.firstButtonIds('en'))).resolves.toEqual(['a0', 'a1', 'a2']);
  });
});

describe('limitsFor', () => {
  it('fills each missing or unusable value from the defaults', async () => {
    const w = world();
    w.settings.seed('t1', { limits: { maxChars: 120, rudeLimit: 0, voiceMinutes: 0, fallbackOn: true } });
    const out = await w.tenant.run({ tenantId: 't1' }, () => w.service.limitsFor());
    expect(out).toEqual({ maxChars: 120, rudeLimit: 3, outsideLimit: 2, maxSpeechSeconds: 30, voiceMinutes: 0, fallbackOn: true, waitSeconds: 10 });
  });
});
