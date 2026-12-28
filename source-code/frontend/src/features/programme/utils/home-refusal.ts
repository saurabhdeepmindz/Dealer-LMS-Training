/**
 * @file    home-refusal.ts
 * @module  ProgrammeFeature
 * @story   US-CUS03-008
 * @subtask ST-CUS03-008-FE-04
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: tells whether an error from the server is the refusal for a locked or unknown stage (403, 404). Such a refusal is shown as the home screen with no tip content; any other error is left to the platform handling.
 */
import { ApiError } from '@/lib/api-client';
import { ROUTES } from '@/constants/addressMap';

/** The home address after a refusal for a locked or unknown stage, else null. */
export function homeAfterRefusal(error: unknown): string | null {
  return error instanceof ApiError && (error.status === 403 || error.status === 404) ? ROUTES.home : null;
}
