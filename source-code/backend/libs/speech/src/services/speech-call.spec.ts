/**
 * @file    speech-call.spec.ts
 * @module  Speech
 * @story   US-CUS04-016
 * @status  built
 * @since   2026-12-29
 *
 * In plain words: the platform side of one speech call: the tenant's key, a time limit, the clip deleted whatever happens, and nothing personal in the log.
 */
import { existsSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ProviderFailedException } from '../errors/provider-failed.exception.js';
import { ClipDisposer } from './clip-disposer.service.js';
import { SpeechCallRunner } from './speech-call-runner.service.js';

const KEY = 'secret-provider-key';
const build = (over: { key?: () => Promise<Buffer>; timeoutMs?: number } = {}) => {
  const lines: string[] = [];
  const disposer = new ClipDisposer((line) => void lines.push(line));
  const runner = new SpeechCallRunner({ keys: { getKey: over.key ?? (async () => Buffer.from(KEY)) }, keyName: 'speech-provider-key', timeoutMs: over.timeoutMs ?? 200, disposer, log: (line) => void lines.push(line) });
  return { runner, disposer, lines };
};
const clip = () => ({ bytes: Buffer.from('my number is 9876543210') });
const wiped = (c: { bytes: Uint8Array }) => c.bytes.every((b) => b === 0);

describe('SpeechCallRunner.run', () => {
  it('TC-CUS04-016-S01: gives the call the tenant key from the key service and writes it nowhere', async () => {
    const w = build();
    let seen = '';
    await expect(w.runner.run('t1', clip(), async (key) => { seen = key.toString(); return 'hello'; })).resolves.toBe('hello');
    expect(seen).toBe(KEY);
    expect(w.lines.join()).not.toContain(KEY);
  });

  it('TC-CUS04-016-S02: deletes the clip when the text is back, and when the call fails', async () => {
    const ok = clip();
    await build().runner.run('t1', ok, async () => 'x');
    const failed = clip();
    await expect(build().runner.run('t1', failed, async () => { throw new Error('provider y'); })).rejects.toBeInstanceOf(ProviderFailedException);
    expect([wiped(ok), wiped(failed)]).toEqual([true, true]);
  });

  it('TC-CUS04-016-S03: logs no words, name or number of the clip', async () => {
    const w = build();
    await expect(w.runner.run('t1', clip(), async () => { throw new Error('clip said 9876543210'); })).rejects.toBeInstanceOf(ProviderFailedException);
    expect(w.lines.join()).not.toContain('9876543210');
  });

  it('TC-CUS04-016-E01: a slow provider times out, and no provider detail is in the answer', async () => {
    const err = await build({ timeoutMs: 20 }).runner.run('t1', clip(), () => new Promise<string>(() => undefined)).catch((e: ProviderFailedException) => e);
    expect(err).toBeInstanceOf(ProviderFailedException);
    expect((err as ProviderFailedException).status).toBe(503);
  });

  it('TC-CUS04-016-P01: a tenant with no key is refused the same way, and the clip is deleted', async () => {
    const c = clip();
    await expect(build({ key: async () => { throw new Error('no key'); } }).runner.run('t1', c, async () => 'x')).rejects.toBeInstanceOf(ProviderFailedException);
    expect(wiped(c)).toBe(true);
  });
});

describe('ClipDisposer.dispose', () => {
  it('wipes the buffer, removes a temporary file and counts, never writing the content', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'clip-'));
    const path = join(dir, 'c.wav');
    writeFileSync(path, 'voice');
    const lines: string[] = [];
    const c = { bytes: Buffer.from('voice'), path };
    const disposer = new ClipDisposer((l) => void lines.push(l));
    await disposer.dispose(c);
    await disposer.dispose(c);
    expect([existsSync(path), wiped(c)]).toEqual([false, true]);
    expect(lines.join()).not.toContain('voice');
  });
});
