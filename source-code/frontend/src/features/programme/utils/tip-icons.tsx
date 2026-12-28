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

/** The sign of a warning notice (a tip was skipped). */
export function WarnIcon({ size = 20 }: { readonly size?: number }): ReactElement {
  return (
    <svg width={size} height={size} {...BASE}>
      <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
      <path d="M12 9v4M12 17h.01" />
    </svg>
  );
}

/** The sign of an information notice (slow picture, general tips). */
export function InfoIcon({ size = 20 }: { readonly size?: number }): ReactElement {
  return (
    <svg width={size} height={size} {...BASE}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 16v-4M12 8h.01" />
    </svg>
  );
}

/** The motorcycle sign in front of the model name. */
export function BikeIcon({ size = 18 }: { readonly size?: number }): ReactElement {
  return (
    <svg width={size} height={size} {...BASE}>
      <circle cx="5.5" cy="17.5" r="3.5" />
      <circle cx="18.5" cy="17.5" r="3.5" />
      <path d="M15 6h2l-3 6-3-3 3-2M12 17.5V14l-3-3" />
    </svg>
  );
}

/** The small arrow that shows the model list can be opened. */
export function ChevronDownIcon({ size = 16 }: { readonly size?: number }): ReactElement {
  return (
    <svg width={size} height={size} {...BASE}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
