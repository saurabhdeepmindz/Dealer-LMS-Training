/**
 * @file    index.ts
 * @module  Speech
 *
 * @description
 * Public exports of the speech library. In plain words: the only file other code imports from.
 *
 * @author  Deepmindz presales
 * @version 0.1.0
 * @since   2026-12-27
 *
 * @status  built
 */
export type { AudioClip } from './interfaces/audio-clip.interface.js';
export type { SpeechPort } from './ports/speech.port.js';
export { InMemorySpeech } from './ports/speech.fakes.js';
export { ProviderFailedException } from './errors/provider-failed.exception.js';
export { ClipDisposer } from './services/clip-disposer.service.js';
export { SpeechCallRunner } from './services/speech-call-runner.service.js';
export type { SpeechCallDeps } from './services/speech-call-runner.service.js';
