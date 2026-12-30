/**
 * @file    reads-current.ts
 * @module  Frontend
 * @fix     DEF-CUS-036
 * @status  built
 * @since   2026-12-30
 *
 * In plain words: a Zustand store draws its first state on the server and during hydration. The screens of this app have always
 * drawn the current state there (the language the address asked for, a flow already in progress), so this keeps it so.
 */
import type { StoreApi } from 'zustand/vanilla';

export function readsCurrent<T>(api: StoreApi<T>): StoreApi<T> {
  api.getInitialState = api.getState;
  return api;
}
