import type { LessonClient, LessonVehicle } from '@/features/programme/services/lesson.service';

/** What kind of vehicle screen a lesson needs: none (an ordinary tip), a covered model with points, a model that is not covered (general tips), or no model known yet. */
export type VehicleKind = 'plain' | 'covered' | 'not-covered' | 'unknown';

export function vehicleKind(vehicle: LessonVehicle | null): VehicleKind {
  if (vehicle === null) return 'plain';
  if (!vehicle.general) return 'covered';
  return vehicle.reason === 'none' ? 'unknown' : 'not-covered';
}

/** The vehicle as shown when the customer chose 'Another model': general tips, no points. The contract has no request for it, so the screen only changes how it draws the answer it has. */
export const GENERAL_VEHICLE: LessonVehicle = { general: true, reason: 'not-covered', modelId: null, points: [] };

/**
 * The check of the picker: reads the lesson with the chosen model (API-PRG-03) and throws when the server refuses it (an id that is not in the tenant list, 422). It only reads, so a refused
 * model saves nothing. 'Another model' (null) sends no model id.
 */
export function modelChecker(client: Pick<LessonClient, 'getLesson'>, lessonId: string, language: 'en' | 'hi'): (modelId: string | null) => Promise<void> {
  return async (modelId) => {
    await client.getLesson(lessonId, modelId === null ? { language } : { modelId, language });
  };
}
