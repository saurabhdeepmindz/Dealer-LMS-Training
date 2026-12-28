/**
 * @file    assistant-messages.controller.spec.ts
 * @module  Assistant
 * @story   US-CUS04-006
 * @subtask ST-CUS04-006-BE-01
 * @tc      TC-CUS04-006-S01
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the door of API-AST-06 holds no rule: one read, one transform, behind the assistant permission.
 */
import 'reflect-metadata';
import { describe, expect, it, vi } from 'vitest';
import { AssistantMessagesController } from './assistant-messages.controller.js';
import { ASSISTANT_USE_PERMISSION } from './assistant-window.controller.js';

describe('AssistantMessagesController.list', () => {
  it('reads once and answers through the transformer', async () => {
    const read = vi.fn(async () => 'set' as never);
    const toResponse = vi.fn(() => ({ data: 'out' }) as never);
    const out = await new AssistantMessagesController({ read }, { toResponse }).list({});
    expect(read).toHaveBeenCalledTimes(1);
    expect(toResponse).toHaveBeenCalledWith('set');
    expect(out).toEqual({ data: 'out' });
  });

  it('TC-CUS04-006-S01: asks for the assistant permission, so no session is refused by the route guard', () => {
    const meta = Reflect.getMetadataKeys(AssistantMessagesController.prototype.list).map((k) => JSON.stringify(Reflect.getMetadata(k, AssistantMessagesController.prototype.list)));
    expect(meta.join()).toContain(ASSISTANT_USE_PERMISSION);
  });
});
