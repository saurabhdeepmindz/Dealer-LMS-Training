/**
 * @file    audio-clip.interface.ts
 * @module  Speech
 * @story   US-CUS04-016
 * @subtask ST-CUS04-016-BE-02
 * @status  built
 * @since   2026-12-29
 *
 * In plain words: a voice clip held in memory or in a temporary file.
 */
export interface AudioClip {
  readonly bytes: Uint8Array;
  readonly path?: string;
}
