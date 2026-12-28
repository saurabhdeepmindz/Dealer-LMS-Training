/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/PointNote/PointNote.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-010-FE-04
 * @story US-CUS03-010
 * @contract none
 * @slice 10  @action new  @kind component
 * @hf HF-CUS-07-lesson-tip-education-know-your-bike.html  (states: main, model-not-covered-general-tips, hindi-text, point-note-open)
 */

'use client';

import type { CSSProperties, ReactElement } from 'react';
import { OutputEncoder } from '@/components/shared/OutputEncoder';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';
import type { VehiclePoint } from '@/features/programme/services/lesson.service';

export interface PointNoteProps {
  /** The chosen point, or null when none is chosen. */
  readonly point?: VehiclePoint | null;
  /** Closes the note (the same tip stays); the close control shows only when this is given. */
  readonly onClose?: () => void;
  readonly store?: LanguageStore;
}

const BOX: CSSProperties = { background: 'var(--primary-50)', borderColor: 'var(--primary-100)', minHeight: 56, font: '500 14px/1.45 var(--font-body)' };

/**
 * Class RTM: ST-CUS03-010-FE-04 | US-CUS03-010 | none | criteria none of its own (platform controls apply)
 * @class PointNote
 * In plain words: Draws the note under the vehicle picture of the screen (CUS-07 main; CUS-07 point note open). All text comes from UseText. While no point is chosen it shows the hint;
 * for the chosen point it shows the title and the note as plain text (OutputEncoder) with a close control.
 * @dependencies OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function PointNote({ point = null, onClose, store = languageStore }: PointNoteProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  return (
    <div className="cx-card" style={BOX} aria-live="polite">
      {point === null ? t('vehicle.hint') : (
        <>
          <b>{OutputEncoder.encode(point.title)}.</b> {OutputEncoder.encode(point.note)}
          {onClose ? <> <button type="button" className="cx-link" onClick={onClose}>{t('vehicle.note.close')}</button></> : null}
        </>
      )}
    </div>
  );
}
