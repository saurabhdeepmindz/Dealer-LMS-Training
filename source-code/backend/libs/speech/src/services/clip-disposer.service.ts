/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/speech/src/services/clip-disposer.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-016-BE-02
 * @story US-CUS04-016
 * @contract none
 * @slice 16  @action new  @kind service
 */

import { rm } from 'node:fs/promises';
import type { AudioClip } from '../interfaces/audio-clip.interface.js';

/**
 * Class RTM: ST-CUS04-016-BE-02 | US-CUS04-016 | none | criteria none of its own (platform controls apply)
 * @class ClipDisposer
 * @owasp A02 AC-SEC-CUS-04-X-03
 * Control (A02): The clip is deleted after the call [New (epic-specific clip disposal; action: add to platform)]
 * In plain words: Does one job of the story: platform turns speech into text with the tenant's speech service and keeps no recording. In short: delete the clip (memory buffer or temporary file) when the text is back or the call has failed, so no voice recording exists in storage, logs or backups; write a count only, never the ...
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ClipDisposer {
  private count = 0;
  private readonly done = new WeakSet<object>();

  constructor(private readonly log: (line: string) => void = () => undefined) {}

  /** Wipes the bytes and removes the temporary file; safe to call again. The log holds a count only. */
  async dispose(clip: AudioClip): Promise<void> {
    clip.bytes.fill(0);
    if (clip.path !== undefined) await rm(clip.path, { force: true });
    if (this.done.has(clip)) return;
    this.done.add(clip);
    this.count += 1;
    this.log(`clip disposed count=${this.count}`);
  }
}
