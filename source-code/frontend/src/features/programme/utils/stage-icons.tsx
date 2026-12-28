/**
 * @file    stage-icons.tsx
 * @module  ProgrammeFeature
 * @story   US-CUS03-008
 * @subtask ST-CUS03-008-FE-05
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the two small pictures a stage uses (a lock for a stage that is not open, an arrow for one that is), drawn as in the HF pages. They are decoration only: the state is also written as text.
 */
import type { ReactElement } from 'react';

const BASE = { className: 'ic', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

/** The lock of a stage that is not open yet. */
export function LockIcon({ size = 20 }: { readonly size?: number }): ReactElement {
  return (
    <svg width={size} height={size} {...BASE}>
      <rect x="4" y="11" width="16" height="10" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

/** The arrow of a stage that can be opened. */
export function ArrowIcon({ size = 22 }: { readonly size?: number }): ReactElement {
  return (
    <svg width={size} height={size} {...BASE}>
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}
