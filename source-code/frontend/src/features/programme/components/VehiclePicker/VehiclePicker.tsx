/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/VehiclePicker/VehiclePicker.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-010-FE-02
 * @story US-CUS03-010
 * @contract API-PRG-05
 * @slice 10  @action new  @kind component
 * @hf HF-CUS-07-lesson-tip-education-know-your-bike.html  (states: main, model-not-covered-general-tips, hindi-text, point-note-open)
 */

'use client';

import { useRef, useState, type CSSProperties, type ReactElement } from 'react';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';
import type { ReadLoader } from '@/features/programme/hooks/useProgramme';
import { useVehicleModels } from '@/features/programme/hooks/useVehicleModels';
import type { VehicleModel, VehicleModelPage } from '@/features/programme/services/vehicle-model.service';
import { BikeIcon, ChevronDownIcon, WarnIcon } from '@/features/programme/utils/tip-icons';

/** What the picker keeps: the model chosen now (null: another model, general tips), whether the chooser is open, and whether the refusal message shows. */
export interface PickState {
  readonly selected: string | null;
  readonly open: boolean;
  readonly message: boolean;
}

export interface VehiclePickerProps {
  /** The counter text of the heading line ('Tip 1 of 4'), already in the language of the customer. */
  readonly counter: string;
  /** The id of the model chosen now, or null for another model. */
  readonly selectedId: string | null;
  /** The name to show in the heading line; null shows 'Choose your vehicle'. */
  readonly selectedName: string | null;
  /** Reads the lesson with the model (API-PRG-03); throws when the server refuses it. Nothing is written. */
  readonly check: (modelId: string | null) => Promise<void>;
  /** Called after the server accepted the model. */
  readonly onChosen?: (modelId: string | null) => void;
  readonly loader?: ReadLoader<VehicleModelPage>;
  readonly initialOpen?: boolean;
  readonly initialMessage?: boolean;
  readonly store?: LanguageStore;
}

const CARD: CSSProperties = { display: 'flex', flexDirection: 'column', gap: 8 };
const QUESTION: CSSProperties = { font: '700 16px/1.3 var(--font-body)' };

/** The models in the order of the chooser: covered first, the order of the server kept inside each group. */
export function orderModels(models: readonly VehicleModel[]): VehicleModel[] {
  return [...models.filter((m) => m.covered), ...models.filter((m) => !m.covered)];
}

/**
 * The server decides: the model is taken only when the check passes. Any failure (a refusal, an unknown id, a lost network) keeps the earlier choice, keeps the chooser open and shows
 * the fixed message; the check only reads, so nothing is saved either way.
 */
export async function applyPick(state: PickState, id: string | null, check: (modelId: string | null) => Promise<void>): Promise<PickState> {
  try {
    await check(id);
    return { selected: id, open: false, message: false };
  } catch {
    return { selected: state.selected, open: true, message: true };
  }
}

/**
 * Class RTM: ST-CUS03-010-FE-02 | US-CUS03-010 | API-PRG-05 | criteria AC-US-CUS03-010-14
 * @class VehiclePicker
 * @owasp A03 AC-SEC-CUS-07-01
 * Control (A03): A refused model id keeps the earlier choice and saves nothing [Reuse StrictValidationPipe (LLD-EPIC-PLT-01)]
 * In plain words: Draws the heading line and the chooser of the screen (CUS-07 main; CUS-07 model not covered, general tips; CUS-07 Hindi text). All text comes from UseText. 'Which vehicle do
 * you ride?' lists the models of the tenant (from useVehicleModels, covered first) and 'Another model' last; the screen never builds an id. A model the server refuses (422) keeps the earlier
 * choice, shows the standard message and saves nothing.
 * @dependencies useVehicleModels (ST-CUS03-010-FE-06); LessonClient.getLesson (ST-CUS03-009-FE-09); StrictValidationPipe.transform (LLD-EPIC-PLT-01, ST-PLT01-002-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function VehiclePicker({ counter, selectedId, selectedName, check, onChosen, loader, initialOpen = false, initialMessage = false, store = languageStore }: VehiclePickerProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  const list = useVehicleModels(undefined, loader);
  const [state, setState] = useState<PickState>({ selected: selectedId, open: initialOpen, message: initialMessage });
  const busy = useRef(false);
  const pick = (id: string | null) => () => {
    if (busy.current) return;
    busy.current = true;
    void applyPick(state, id, check).then((next) => { setState(next); if (next.selected === id && !next.message) onChosen?.(id); }).finally(() => { busy.current = false; });
  };
  return (
    <>
      <div className="cx-hd">
        <button type="button" className="cx-link" aria-expanded={state.open} aria-label={t('vehicle.pickerLabel')} onClick={() => setState({ ...state, open: !state.open })}>
          <BikeIcon /> <span className="mdl">{selectedName ?? t('vehicle.choose')}</span> <ChevronDownIcon />
        </button>
        <span>{counter}</span>
      </div>
      {state.open ? (
        <div className="cx-card sel" style={CARD} role="radiogroup" aria-label={t('vehicle.which')}>
          <b style={QUESTION}>{t('vehicle.which')}</b>
          {state.message ? <div className="cx-alert warn" role="alert"><WarnIcon /><div>{t('vehicle.refused')}</div></div> : null}
          {list.status === 'loading' ? <p className="cx-note">{t('vehicle.loading')}</p> : null}
          {list.status === 'error' && list.models === undefined ? <><p className="cx-note">{t('vehicle.error')}</p><button type="button" className="cx-link" onClick={() => void list.reload()}>{t('vehicle.retry')}</button></> : null}
          {orderModels(list.models ?? []).map((m) => <Option key={m.modelId} name={m.name} on={m.modelId === selectedId} onPick={pick(m.modelId)} />)}
          {list.status !== 'loading' ? <Option name={t('vehicle.another')} on={selectedId === null} onPick={pick(null)} /> : null}
        </div>
      ) : null}
    </>
  );
}

function Option({ name, on, onPick }: { readonly name: string; readonly on: boolean; readonly onPick: () => void }): ReactElement {
  return <button type="button" role="radio" className={on ? 'cx-opt on' : 'cx-opt'} aria-checked={on} onClick={onPick}><span className="r"></span>{name}</button>;
}
