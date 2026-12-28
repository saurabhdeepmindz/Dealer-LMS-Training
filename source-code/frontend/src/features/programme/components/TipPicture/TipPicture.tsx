/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/TipPicture/TipPicture.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-009-FE-03
 * @story US-CUS03-009
 * @contract none
 * @slice 9  @action new  @kind component
 * @hf HF-CUS-06-lesson-tip-awareness.html  (states: main, hindi-text, picture-slow-to-load, skipped-tips-offered-again)
 */

'use client';

import type { CSSProperties, ReactElement, ReactNode } from 'react';
import { OutputEncoder } from '@/components/shared/OutputEncoder';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';
import type { PictureStatus } from '@/features/programme/utils/picture-status';
import { PictureIcon } from '@/features/programme/utils/tip-icons';

export interface TipPictureProps {
  /** The address of the picture, or null when the tip has none. */
  readonly address: string | null;
  /** The alternative text of the content version, or null when it gives none. */
  readonly alt: string | null;
  /** True when the picture was made by AI: the label is shown only then. */
  readonly aiGenerated: boolean;
  /** How far the picture has come (the page watches it with usePictureStatus). */
  readonly status: PictureStatus;
  readonly onLoad?: () => void;
  readonly onError?: () => void;
  /** The vehicle model shown in the caption of an Education picture ('Picture: model · text'); none for an ordinary tip. */
  readonly model?: string | null;
  /** Things drawn inside the picture box, such as the red points of a vehicle picture. */
  readonly children?: ReactNode;
  readonly store?: LanguageStore;
}

const FILL: CSSProperties = { position: 'absolute', inset: 0, borderRadius: 0 };
const ABOVE: CSSProperties = { position: 'relative' };

/**
 * Class RTM: ST-CUS03-009-FE-03 | US-CUS03-009 | none | criteria none of its own (platform controls apply)
 * @class TipPicture
 * In plain words: Draws cx-pic of the screen (CUS-06 main; CUS-06 picture slow to load; CUS-07 main). All text comes from UseText. The picture always has the alternative text of the
 * content version; the 'AI-generated picture' label is shown only when the flag is set; while the picture is slow the box shows a skeleton and the loading note (the tip and its buttons already work).
 * @dependencies OutputEncoder (ST-PLT01-003-FE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function TipPicture({ address, alt, aiGenerated, status, onLoad, onError, model = null, children, store = languageStore }: TipPictureProps): ReactElement | null {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  if (address === null && alt === null && !children) return null;
  const img = address !== null && status !== 'failed' ? <img src={address} alt={alt ?? ''} hidden={status !== 'loaded'} onLoad={onLoad} onError={onError} /> : null;
  if (status === 'slow') {
    return (
      <div className="cx-pic slow" aria-busy="true">
        {img}
        <div className="cx-skel" style={FILL} />
        <div className="cap" style={ABOVE}><PictureIcon />{t('lesson.pictureLoading')}</div>
        {children}
      </div>
    );
  }
  const text = OutputEncoder.encode(alt ?? '');
  const caption = model !== null ? t('vehicle.pictureLabel', { model: OutputEncoder.encode(model), alt: text }) : t('lesson.pictureLabel', { alt: text });
  const tag = aiGenerated ? <span className="tag">{t('lesson.aiTag')}</span> : null;
  if (status === 'loaded') return <div className="cx-pic">{img}{tag}{children}</div>;
  return (
    <div className="cx-pic">
      {img}
      <div className="cap"><PictureIcon />{caption}</div>
      {tag}
      {children}
    </div>
  );
}
