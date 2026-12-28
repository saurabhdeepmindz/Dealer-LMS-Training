/**
 * @file    speech.port.ts
 * @module  Speech
 * @story   US-CUS04-004
 * @subtask S20 PLAN ports
 * @status  built
 * @since   2026-12-29
 *
 * In plain words: the one door to speech to text; the real adapter is built by EPIC-CUS-05 (US-CUS05-003).
 */
import type { AudioClip } from '../interfaces/audio-clip.interface.js';

export interface SpeechPort {
  /** The words of the clip; an empty text when nothing was understood. */
  toText(tenantId: string, clip: AudioClip): Promise<string>;
}
