/**
 * @file    tip-icons.tsx
 * @module  ProgrammeFeature
 * @story   US-CUS03-009
 * @subtask ST-CUS03-009-FE-03
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the small drawings of the tip screens, as the HF pages draw them: the picture sign of a picture box, the notice signs and the back arrow. Drawings only; no text.
 */
import type { ReactElement } from 'react';

const BASE = { className: 'ic', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

/** The picture sign in the caption of a picture box. */
export function PictureIcon({ size = 40 }: { readonly size?: number }): ReactElement {
  return (
    <svg width={size} height={size} {...BASE}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" />
    </svg>
  );
}
