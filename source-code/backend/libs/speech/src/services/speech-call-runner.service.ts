/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/libs/speech/src/services/speech-call-runner.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-016-BE-01
 * @story US-CUS04-016
 * @contract none
 * @slice 16  @action new  @kind service
 */

import type { KeyServicePort } from '@libs/infrastructure';
import { ProviderFailedException } from '../errors/provider-failed.exception.js';
import type { AudioClip } from '../interfaces/audio-clip.interface.js';
import type { ClipDisposer } from './clip-disposer.service.js';

/**
 * Class RTM: ST-CUS04-016-BE-01 | US-CUS04-016 | none | criteria none of its own (platform controls apply)
 * @class SpeechCallRunner
 * @owasp A02 AC-SEC-CUS-04-X-02
 * @owasp A02 AC-SEC-CUS-10-12
 * Control (A02): The speech key is read from the key service only [Reuse KeyServicePort (LLD-EPIC-PLT-01)]
 * Control (A02): No voice recording, name or number is stored; log lines are masked [Reuse LogMasker, MaskedLogger (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform turns speech into text with the tenant's speech service and keeps no recording. In short: read the tenant's provider key from KeyServicePort.getKey; the key is never in the repository, logs or responses.
 * @dependencies KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); ClipDisposer.dispose (ST-CUS04-016-BE-02); MaskedLogger.log (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03); LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface SpeechCallDeps {
  readonly keys: Pick<KeyServicePort, 'getKey'>;
  /** AssistantOutsideCalls.keyNames().speech */
  readonly keyName: string;
  /** AssistantOutsideCalls.speechRule().timeoutMs */
  readonly timeoutMs: number;
  readonly disposer: Pick<ClipDisposer, 'dispose'>;
  readonly log: (line: string) => void;
}

export class SpeechCallRunner {
  constructor(private readonly deps: SpeechCallDeps) {}

  /** `operation` sends the clip to the provider (through OutsideCallClient) with the tenant's key. */
  async run<T>(tenantId: string, clip: AudioClip, operation: (key: Buffer) => Promise<T>): Promise<T> {
    try {
      const key = await this.deps.keys.getKey(`${this.deps.keyName}-${tenantId}`);
      return await this.within(operation(key));
    } catch (error) {
      this.deps.log(`speech call failed tenant=${tenantId}`);
      throw new ProviderFailedException(error);
    } finally {
      await this.deps.disposer.dispose(clip);
    }
  }

  private async within<T>(work: Promise<T>): Promise<T> {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const late = new Promise<never>((_resolve, reject) => {
      timer = setTimeout(() => reject(new Error('speech call timed out')), this.deps.timeoutMs);
    });
    try {
      return await Promise.race([work, late]);
    } finally {
      clearTimeout(timer);
    }
  }
}
