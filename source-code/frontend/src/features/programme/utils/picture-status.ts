/**
 * @file    picture-status.ts
 * @module  ProgrammeFeature
 * @story   US-CUS03-009
 * @subtask ST-CUS03-009-FE-03
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: tells how far a tip picture has come: loading, slow (the time is up and it has not arrived: the screen then shows the loading note and the tip and its buttons already work), loaded or failed.
 */
'use client';

import { useCallback, useEffect, useState } from 'react';

export type PictureStatus = 'loading' | 'slow' | 'loaded' | 'failed';
export type PictureEvent = 'timeout' | 'loaded' | 'error';

/** The slow note comes after this long without the picture. */
export const SLOW_AFTER_MS = 3000;

/** The next status; a picture that has loaded or failed stays so. */
export function nextPictureStatus(status: PictureStatus, event: PictureEvent): PictureStatus {
  if (status === 'loaded' || status === 'failed') return status;
  if (event === 'loaded') return 'loaded';
  if (event === 'error') return 'failed';
  return 'slow';
}

export interface PictureWatch {
  readonly status: PictureStatus;
  readonly onLoad: () => void;
  readonly onError: () => void;
}

/** Watches one picture address: starts as loading, turns slow after the time, and starts again when the address changes. */
export function usePictureStatus(address: string | null, slowAfterMs: number = SLOW_AFTER_MS): PictureWatch {
  // @fix DEF-CUS-034: a new address starts as loading while it is drawn, not in an effect after it
  const [watched, setWatched] = useState<{ address: string | null; status: PictureStatus }>({ address, status: 'loading' });
  if (watched.address !== address) setWatched({ address, status: 'loading' });
  const status = watched.address === address ? watched.status : 'loading';
  const take = useCallback((event: PictureEvent) => setWatched((w) => ({ ...w, status: nextPictureStatus(w.status, event) })), []);
  useEffect(() => {
    if (address === null) return undefined;
    const timer = setTimeout(() => take('timeout'), slowAfterMs);
    return () => clearTimeout(timer);
  }, [address, slowAfterMs, take]);
  const onLoad = useCallback(() => take('loaded'), [take]);
  const onError = useCallback(() => take('error'), [take]);
  return { status, onLoad, onError };
}
