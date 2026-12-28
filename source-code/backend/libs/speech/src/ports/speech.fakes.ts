/**
 * @file    speech.fakes.ts
 * @module  Speech
 * @story   US-CUS04-004
 * @subtask S20 PLAN ports
 * @status  built
 * @since   2026-12-29
 *
 * In plain words: a stand-in speech provider that can be told what to say, to fail and to be slow.
 */
import type { AudioClip } from '../interfaces/audio-clip.interface.js';
import type { SpeechPort } from './speech.port.js';

export class InMemorySpeech implements SpeechPort {
  readonly heard: string[] = [];
  private words = '';
  private failure: Error | undefined;
  private slow = false;

  says(words: string): void { this.words = words; }
  failNext(error: Error): void { this.failure = error; }
  hangNext(): void { this.slow = true; }

  toText(tenantId: string, _clip: AudioClip): Promise<string> {
    this.heard.push(tenantId);
    const { failure, slow } = this;
    this.failure = undefined;
    this.slow = false;
    if (failure) return Promise.reject(failure);
    return slow ? new Promise<string>(() => undefined) : Promise.resolve(this.words);
  }
}
