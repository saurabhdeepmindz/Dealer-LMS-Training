/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/hooks/useVehicleModels.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-010-FE-06
 * @story US-CUS03-010
 * @contract API-PRG-05
 * @slice 10  @action new  @kind hook
 * @hf HF-CUS-07-lesson-tip-education-know-your-bike.html  (states: main, model-not-covered-general-tips, hindi-text, point-note-open)
 */

'use client';

import { queryOptions } from '@tanstack/react-query';
import { programmeKeys } from '@/features/programme/hooks/programme.keys';
import { useRead, withSessionCheck, type Read, type ReadOptions } from '@/features/programme/hooks/useProgramme';
import { VehicleModelClient, type VehicleModel, type VehicleModelPage, type VehicleModelQuery } from '@/features/programme/services/vehicle-model.service';

/** The read of API-PRG-05 (the search text is part of the key). */
export function vehicleModelsQuery(client: Pick<VehicleModelClient, 'listModels'> = new VehicleModelClient(), query?: VehicleModelQuery, onLost?: () => void): ReadOptions<VehicleModelPage> {
  const read = () => client.listModels({ ...(query?.search !== undefined ? { search: query.search } : {}), ...(query?.limit !== undefined ? { limit: query.limit } : {}) });
  return queryOptions<VehicleModelPage, Error, VehicleModelPage, readonly unknown[]>({ queryKey: programmeKeys.vehicleModels(query?.search), queryFn: withSessionCheck(read, onLost) });
}

export interface VehicleModelsRead {
  readonly status: Read<VehicleModelPage>['status'];
  readonly models: readonly VehicleModel[] | undefined;
  readonly nextCursor: string | null | undefined;
  readonly error: Error | undefined;
  readonly reload: () => Promise<void>;
}

/**
 * Class RTM: ST-CUS03-010-FE-06 | US-CUS03-010 | API-PRG-05 | criteria none of its own (platform controls apply)
 * @class useVehicleModels
 * In plain words: Loads or sends data for the screen and hands the result to the component. It lists the vehicle models through VehicleModelClient with the key from programmeKeys
 * and gives the data, the loading state and the error; a 401 goes to the session-expired handler; what may be kept is in the query cache until the session ends.
 * @dependencies VehicleModelClient.listModels (ST-CUS03-010-FE-07)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function useVehicleModels(query?: VehicleModelQuery, options?: ReadOptions<VehicleModelPage>): VehicleModelsRead {
  const read = useRead(options ?? vehicleModelsQuery(undefined, query));
  return { status: read.status, models: read.data?.models, nextCursor: read.data?.nextCursor, error: read.error, reload: read.reload };
}
