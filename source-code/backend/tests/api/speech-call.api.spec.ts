/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/tests/api/speech-call.api.spec.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-016-IN-01
 * @story US-CUS04-016
 * @contract API-AST-04
 * @slice 16  @action new  @kind test
 */

import { describe, expect, it } from 'vitest';
import { ClipDisposer, ProviderFailedException, SpeechCallRunner } from '@libs/speech';
import type { SpeechPort } from '@libs/speech';
import { AssistantOutsideCalls } from '../../config/assistant-outside-calls.js';

const KEY = 'provider-key-value';
const lines: string[] = [];
const asked: string[] = [];
const runner = new SpeechCallRunner({
  keys: { getKey: async (name) => { asked.push(name); return Buffer.from(KEY); } },
  keyName: AssistantOutsideCalls.keyNames().speech,
  timeoutMs: 50,
  disposer: new ClipDisposer((line) => void lines.push(line)),
  log: (line) => void lines.push(line),
});

/** The stand-in provider adapter: what SpeechAdapter of EPIC-CUS-05 will do with the runner. */
const provider = (send: () => Promise<string>): SpeechPort => ({ toText: (tenantId, clip) => runner.run(tenantId, clip, () => send()) });

describe('the speech call with a stand-in provider', () => {
  it('TC-CUS04-016-S01: the key is asked from the key service for the tenant and is in no log line', async () => {
    const clip = { bytes: Buffer.from('voice of 9876543210') };
    await expect(provider(async () => 'hello').toText('t1', clip)).resolves.toBe('hello');
    expect(asked).toEqual(['assistant-speech-key-t1']);
    expect(clip.bytes.every((b) => b === 0)).toBe(true);
    expect(lines.join()).not.toMatch(/provider-key-value|9876543210/);
  });

  it('TC-CUS04-016-S02 and E01: a provider error or time-out is the standard failure and the clip is gone', async () => {
    for (const send of [async (): Promise<string> => { throw new Error('acme said no'); }, () => new Promise<string>(() => undefined)]) {
      const clip = { bytes: Buffer.from('voice') };
      const error = await provider(send).toText('t1', clip).catch((e: ProviderFailedException) => e);
      expect(error).toBeInstanceOf(ProviderFailedException);
      expect(JSON.stringify((error as ProviderFailedException).toBody('r'))).not.toContain('acme');
      expect(clip.bytes.every((b) => b === 0)).toBe(true);
    }
  });
});
