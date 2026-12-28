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
  const [status, setStatus] = useState<PictureStatus>('loading');
  useEffect(() => {
    setStatus('loading');
    if (address === null) return undefined;
    const timer = setTimeout(() => setStatus((s) => nextPictureStatus(s, 'timeout')), slowAfterMs);
    return () => clearTimeout(timer);
  }, [address, slowAfterMs]);
  const onLoad = useCallback(() => setStatus((s) => nextPictureStatus(s, 'loaded')), []);
  const onError = useCallback(() => setStatus((s) => nextPictureStatus(s, 'error')), []);
  return { status, onLoad, onError };
}
