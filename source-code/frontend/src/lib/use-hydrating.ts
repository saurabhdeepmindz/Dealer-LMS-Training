/**
 * @file    use-hydrating.ts
 * @module  Frontend
 * @fix     DEF-CUS-036
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: true only in the browser while the page drawn by the server is being taken over, so a part can leave out what
 * the server could not know (the name kept in the tab). After the first screen it stays false.
 */
'use client';

import { useEffect } from 'react';
import { useStore } from 'zustand';
import { createStore } from 'zustand/vanilla';

const page = createStore<{ readonly takenOver: boolean }>(() => ({ takenOver: false }));

export function useHydrating(): boolean {
  const takenOver = useStore(page, (s) => s.takenOver);
  useEffect(() => page.setState({ takenOver: true }), []);
  return typeof window !== 'undefined' && !takenOver;
}
