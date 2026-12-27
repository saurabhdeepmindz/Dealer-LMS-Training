/**
 * @file    index.ts
 * @module  Content
 *
 * @description
 * Public exports of the content library. In plain words: the only file other code imports from.
 *
 * @author  Deepmindz presales
 * @version 0.1.0
 * @since   2026-12-27
 *
 * @status  skeleton
 */
export { LessonNotFoundException } from './errors/lesson-not-found.exception.js';
export { FileChecksumException } from './errors/file-checksum.exception.js';
export { isPublishedLessonContent } from './ports/lesson-source.port.js';
export type { LocalText, PublishedChoice, PublishedClip, PublishedLessonContent, PublishedLessonInput, PublishedLessonSourcePort, PublishedPicture, PublishedTip, TipKind } from './ports/lesson-source.port.js';
export { isSignedAddress } from './ports/media-address.port.js';
export type { MediaAddressPort, SignedAddress, SignedAddressInput } from './ports/media-address.port.js';
export { InMemoryLessonSource } from './ports/lesson-source.fakes.js';
export { FakeMediaAddress } from './ports/media-address.fakes.js';
export { TipLanguagePicker } from './services/tip-language-picker.service.js';
export type { PickedText } from './services/tip-language-picker.service.js';
export { LessonMediaAddressResolver } from './services/lesson-media-address.service.js';
export type { MediaRequest, MediaResolveInput, MediaResolverDeps } from './services/lesson-media-address.service.js';
export { LessonContentReader } from './services/lesson-content-reader.service.js';
export type { ContentChoice, ContentTip, LessonContent, LessonContentDeps, LessonContentInput } from './services/lesson-content-reader.service.js';
