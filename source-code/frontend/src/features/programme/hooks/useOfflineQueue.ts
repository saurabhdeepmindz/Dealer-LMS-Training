/**
 * @file    useOfflineQueue.ts
 * @module  ProgrammeFeature
 * @story   US-CUS02-011
 * @fix     DEF-CUS-039
 * @status  built
 * @since   2027-01-01
 *
 * In plain words: the one offline queue of the running page, made when a tip is first saved and listening for the network from then
 * on. A browser that cannot store on the device has no queue, and a save then fails as before.
 */
'use client';

import type { QueryClient } from '@tanstack/react-query';
import { ConnectionStatus } from '@/lib/connection-status';
import { EncryptedQueueStore } from '@/lib/offline/encrypted-queue-store';
import { OfflineAnswerQueue, newQueueKey, type ProgressSender, type QueueParts } from '@/lib/offline/offline-answer-queue';
import { signInMark, type SignInMark } from '@/lib/offline/sign-in-mark';
import { forgetAfterSave } from '@/features/programme/hooks/programme.keys';
import { ProgressApi } from '@/features/programme/services/progress.service';

export interface AppQueueParts {
  readonly client: QueryClient;
  readonly api?: ProgressSender;
  readonly store?: QueueParts['store'];
  readonly connection?: QueueParts['connection'];
  readonly mark?: Pick<SignInMark, 'current'>;
}

/** A queue that sends through the progress client, forgets the read progress after each send and starts listening at once. */
export function createAppQueue({ client, api = new ProgressApi(), store = new EncryptedQueueStore(), connection = new ConnectionStatus(), mark = signInMark }: AppQueueParts): OfflineAnswerQueue {
  const queue = new OfflineAnswerQueue({
    api: {
      send: async (lessonId, body, key) => {
        const answer = await api.send(lessonId, body, key);
        forgetAfterSave(client);
        return answer;
      },
    },
    store,
    connection,
    newKey: newQueueKey,
    customerId: () => mark.current(),
    cleaner: { clear: () => store.wipe() },
  });
  mark.current();
  queue.start();
  return queue;
}

let shared: OfflineAnswerQueue | undefined;

/** The queue of the browser page; none on the server or where the device has no database. */
export function appQueue(client?: QueryClient): OfflineAnswerQueue | undefined {
  if (typeof window === 'undefined' || typeof indexedDB === 'undefined') return undefined;
  if (!shared && client) shared = createAppQueue({ client });
  return shared;
}
