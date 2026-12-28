/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/HotspotPicture/HotspotPicture.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-010-FE-03
 * @story US-CUS03-010
 * @contract none
 * @slice 10  @action new  @kind component
 * @hf HF-CUS-07-lesson-tip-education-know-your-bike.html  (states: main, model-not-covered-general-tips, hindi-text, point-note-open)
 */

'use client';

import { paint } from '@/lib/paint';
import type { CSSProperties, ReactElement } from 'react';
import { OutputEncoder } from '@/components/shared/OutputEncoder';
import { languageStore, type LanguageStore } from '@/store/language.store';
import { TipPicture } from '@/features/programme/components/TipPicture';
import type { VehiclePoint } from '@/features/programme/services/lesson.service';
import type { PictureStatus } from '@/features/programme/utils/picture-status';

/** A point of the vehicle picture. The place (x and y, in percent of the picture) is optional: the contract gives none yet, so points without one are spread along the picture. */
export interface HotspotPoint extends VehiclePoint {
  readonly x?: number;
  readonly y?: number;
}

export interface HotspotPictureProps {
  readonly address: string | null;
  readonly alt: string | null;
  readonly aiGenerated: boolean;
  readonly status: PictureStatus;
  readonly onLoad?: () => void;
  readonly onError?: () => void;
  /** The model shown in the caption, or null for a generic picture. */
  readonly model: string | null;
  /** The points of the picture; a generic picture has none. */
  readonly points: readonly HotspotPoint[];
  /** The id of the chosen point, or null when none is chosen. */
  readonly chosenId: string | null;
  /** Called with the id of the point to choose, or null to close the note. */
  readonly onPoint: (id: string | null) => void;
  readonly store?: LanguageStore;
}

const ROW = 62;

/** The place of one point: where the content says, else spread evenly along the picture (the point is 48 px wide, so the centre is moved back by 24 px). */
export function pointStyle(point: HotspotPoint, index: number, count: number): Pick<CSSProperties, 'left' | 'top'> {
  const x = point.x ?? Math.round(((index + 1) / (count + 1)) * 1000) / 10;
  const y = point.y ?? ROW;
  return { left: `calc(${x}% - 24px)`, top: `calc(${y}% - 24px)` };
}

/** A tap on the chosen point closes it; a tap on another point chooses that one. */
export function nextChosen(current: string | null, tapped: string): string | null {
  return current === tapped ? null : tapped;
}

/**
 * Class RTM: ST-CUS03-010-FE-03 | US-CUS03-010 | none | criteria AC-US-CUS03-010-15
 * @class HotspotPicture
 * @owasp A03 AC-SEC-CUS-07-04
 * Control (A03): Point notes and tip text are shown as text; script does not run [Reuse OutputEncoder (LLD-EPIC-PLT-01)]
 * In plain words: Draws cx-pic and the cx-spot buttons of the screen (CUS-07 main; CUS-07 model not covered, general tips; CUS-07 point note open). All text comes from UseText. The picture
 * has its alternative text and one button for each point (a generic picture has none); a tap chooses the point and a tap on the same point closes it (the note is drawn by PointNote).
 * @dependencies OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01); PointNote (ST-CUS03-010-FE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function HotspotPicture({ address, alt, aiGenerated, status, onLoad, onError, model, points, chosenId, onPoint, store = languageStore }: HotspotPictureProps): ReactElement | null {
  return (
    <TipPicture address={address} alt={alt} aiGenerated={aiGenerated} status={status} onLoad={onLoad} onError={onError} model={model} store={store}>
      {points.map((p, i) => (
        <button key={p.id} type="button" className={p.id === chosenId ? 'cx-spot on' : 'cx-spot'} ref={paint(pointStyle(p, i, points.length))} aria-label={OutputEncoder.encode(p.title)} aria-pressed={p.id === chosenId} onClick={() => onPoint(nextChosen(chosenId, p.id))}><i /></button>
      ))}
    </TipPicture>
  );
}
