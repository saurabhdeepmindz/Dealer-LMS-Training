/**
 * @file    seed.ts
 * @module  CustomerApi
 * @fix     DEF-PLT-001
 *
 * In plain words: gives the in-memory stand-ins of a local run one synthetic tenant and dealer and a few made-up lessons, so a person can open the
 * app with the local dealer token. Nothing here is real data, and outside local the stand-ins do not exist.
 */
import { seedSyntheticLessons } from '@libs/local-stand-ins';
import { LOCAL_LOOK } from '../../../../config/local.js';
import type { LocalSettings } from '../../../../config/local.js';
import type { composeCustomerApi } from './compose.js';

type Seeds = ReturnType<typeof composeCustomerApi>['seed'];

export async function seedLocal(seeds: Seeds, local: LocalSettings, appEnv: string): Promise<void> {
  const { tenantId, dealerId, dealerToken } = local;
  const dealers = seeds.dealerTokens as unknown as { seed(token: string, answer: object): void };
  const settings = seeds.tenantSettings as unknown as { seed(tenantId: string, settings: object): void };
  const messages = seeds.textMessages as unknown as { seed(state: object): void };
  dealers.seed(dealerToken, { tenantId, dealerId, dealerName: 'Local Motors', dealerActive: true });
  settings.seed(tenantId, { look: LOCAL_LOOK });
  messages.seed({ tenantId, configured: true });
  seedSyntheticLessons(appEnv, tenantId, seeds.lessons);
}
