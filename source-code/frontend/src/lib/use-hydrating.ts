/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/src/lib/use-hydrating.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-008-FE-01
 * @story US-CUS02-008
 * @contract none
 * @defect DEF-CUS-012
 */
'use client';

import { useSyncExternalStore } from 'react';

const never = () => () => undefined;

/**
 * useHydrating: true only while React takes over the HTML that the server sent.
 * In plain words: a screen that reads the browser's storage draws, in that one pass, what the server drew without the storage, and
 * the stored values right after it. On the server, and on a screen drawn in the browser only, the answer is false.
 */
export function useHydrating(): boolean {
  return useSyncExternalStore(never, () => false, () => typeof window !== 'undefined');
}
