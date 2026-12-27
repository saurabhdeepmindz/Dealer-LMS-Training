/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/features/auth/components/ConsentChoices/ConsentChoices.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-009-FE-03
 * @story US-CUS01-009
 * @contract none
 * @slice 9  @action new  @kind component
 * @hf HF-CUS-03-consent.html  (states: main, hindi-text, full-text-failed-to-load)
 */

'use client';

import type { ReactElement } from 'react';
import { OutputEncoder } from '@/components/shared/OutputEncoder';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';
import { registrationDraftStore, type RegistrationDraftStore } from '@/store/registration-draft.store';

export interface ChoiceValues { readonly messages: boolean; readonly improveLessons: boolean }
export interface ChoiceText { readonly key: string; readonly required: boolean; readonly label: string; readonly text: string }

const OPTIONAL = ['messages', 'improveLessons'] as const;

/** One optional choice is flipped: the draft keeps it and the screen is told. The learning record and unknown keys change nothing. */
export function toggleChoice(draft: RegistrationDraftStore, values: ChoiceValues, key: string, on: boolean, onChange?: (values: ChoiceValues) => void): ChoiceValues {
  if (key !== 'messages' && key !== 'improveLessons') return values;
  const next = { ...values, [key]: on === true } as ChoiceValues;
  draft.save({ messages: next.messages, improveLessons: next.improveLessons });
  onChange?.(next);
  return next;
}

export interface ConsentChoicesProps {
  /** The choices of the notice (API-AUTH-08): the texts come from the server. */
  readonly choices: ReadonlyArray<ChoiceText>;
  readonly values: ChoiceValues;
  readonly onChange?: (values: ChoiceValues) => void;
  readonly draft?: RegistrationDraftStore;
  readonly store?: LanguageStore;
}

const CARD = { display: 'flex', gap: 12, alignItems: 'flex-start', minHeight: 56 } as const;
const BOX = { width: 24, height: 24, accentColor: 'var(--primary-500)', flex: 'none', marginTop: 2 } as const;
const TITLE = { font: '700 15px/1.3 var(--font-body)' } as const;

/**
 * Class RTM: ST-CUS01-009-FE-03 | US-CUS01-009 | none | criteria none of its own (platform controls apply)
 * @class ConsentChoices
 * In plain words: The three consent choices as tick boxes.
 * @dependencies RegistrationDraftStore (ST-CUS01-008-FE-10)
 */
export function ConsentChoices({ choices, values, onChange, draft = registrationDraftStore, store = languageStore }: ConsentChoicesProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  const byKey = new Map(choices.map((c) => [c.key, c]));
  const record = byKey.get('learningRecord');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {record ? (
        <label className="cx-card" style={CARD}>
          <input type="checkbox" name="learningRecord" style={BOX} checked disabled readOnly />
          <span>
            <b style={TITLE}><OutputEncoder text={record.label} /></b> <span className="cx-note">· {t('auth.consent.needed')}</span>
            <br />
            <span className="cx-note" style={{ fontSize: 14 }}><OutputEncoder text={record.text} /></span>
          </span>
        </label>
      ) : null}
      {OPTIONAL.map((key) => {
        const c = byKey.get(key);
        if (!c) return null;
        return (
          <label className="cx-card" style={CARD} key={key}>
            <input type="checkbox" name={key} style={BOX} checked={values[key] === true} onChange={(e) => toggleChoice(draft, values, key, e.target.checked, onChange)} />
            <span>
              <b style={TITLE}><OutputEncoder text={c.label} /></b>
              <br />
              <span className="cx-note" style={{ fontSize: 14 }}><OutputEncoder text={c.text} /></span>
            </span>
          </label>
        );
      })}
    </div>
  );
}
