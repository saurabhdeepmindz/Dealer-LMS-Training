/**
 * @file    index.ts
 * @module  ProgrammeFeature
 *
 * @description
 * Public exports of the programme feature. In plain words: the only file other features may import from.
 *
 * @author  Deepmindz presales
 * @version 0.1.0
 * @since   2026-12-27
 *
 * @status  built
 */
export { programmeKeys } from '@/features/programme/hooks/programme.keys';
export { appQueue } from '@/features/programme/hooks/useOfflineQueue';
export { ProgressApi } from '@/features/programme/services/progress.service';
export type { ProgressView } from '@/features/programme/services/progress.service';
export { HomePage } from '@/features/programme/components/HomePage';
export type { HomePageProps } from '@/features/programme/components/HomePage';
export { LessonTipPage, refusalTarget } from '@/features/programme/components/LessonTipPage';
export type { LessonTipPageProps } from '@/features/programme/components/LessonTipPage';
export { StageCompletePage } from '@/features/programme/components/StageCompletePage';
export type { StageCompletePageProps } from '@/features/programme/components/StageCompletePage';
