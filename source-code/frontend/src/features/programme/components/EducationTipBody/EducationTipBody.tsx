/**
 * @file    EducationTipBody.tsx
 * @module  ProgrammeFeature
 * @story   US-CUS03-010
 * @subtask ST-CUS03-010-FE-01 (part of LessonTipPage)
 * @hf      HF-CUS-07-lesson-tip-education-know-your-bike.html  (states: main, model-not-covered-general-tips, point-note-open)
 *
 * In plain words: draws the middle of the Education tip screen: for a covered model the vehicle picture with its red points and the note of the chosen point, for a model that is not covered
 * the notice of general tips and a picture without points; the heading and the text of the tip come in as children. It holds no state; LessonTipPage owns it.
 */
'use client';

import type { ReactElement, ReactNode } from 'react';
import { GeneralTipsNotice } from '@/features/programme/components/GeneralTipsNotice';
import { HotspotPicture } from '@/features/programme/components/HotspotPicture';
import { PointNote } from '@/features/programme/components/PointNote';
import { TipPicture } from '@/features/programme/components/TipPicture';
import type { LessonTip, LessonVehicle } from '@/features/programme/services/lesson.service';
import type { PictureWatch } from '@/features/programme/utils/picture-status';
import type { LanguageStore } from '@/store/language.store';

export interface EducationTipBodyProps {
  readonly tip: LessonTip;
  readonly vehicle: LessonVehicle;
  readonly picture: PictureWatch;
  readonly chosenId: string | null;
  readonly onPoint: (id: string | null) => void;
  readonly store: LanguageStore;
  /** The heading and the text of the tip. */
  readonly children: ReactNode;
}

export function EducationTipBody({ tip, vehicle, picture, chosenId, onPoint, store, children }: EducationTipBodyProps): ReactElement {
  if (vehicle.general) {
    return (
      <>
        {vehicle.reason === 'none' ? null : <GeneralTipsNotice store={store} />}
        <TipPicture address={tip.pictureAddress} alt={tip.pictureAlt} aiGenerated={tip.aiGenerated} status={picture.status} onLoad={picture.onLoad} onError={picture.onError} store={store} />
        {children}
      </>
    );
  }
  const chosen = vehicle.points.find((p) => p.id === chosenId) ?? null;
  return (
    <>
      <HotspotPicture address={tip.pictureAddress} alt={tip.pictureAlt} aiGenerated={tip.aiGenerated} status={picture.status} onLoad={picture.onLoad} onError={picture.onError} model={vehicle.name ?? null} points={vehicle.points} chosenId={chosenId} onPoint={onPoint} store={store} />
      <PointNote point={chosen} onClose={() => onPoint(null)} store={store} />
      {children}
    </>
  );
}
