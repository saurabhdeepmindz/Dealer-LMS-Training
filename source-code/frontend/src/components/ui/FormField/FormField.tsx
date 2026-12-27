/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/frontend/src/components/ui/FormField/FormField.tsx
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-008-FE-04
 * @story US-CUS01-008
 * @contract none
 * @slice 8  @action new  @kind component
 * @hf HF-CUS-02-registration-name-and-mobile-number.html  (states: main, mobile-number-already-registered, text-message-could-not-be-sent)
 */

import type { ChangeEvent, ReactElement } from 'react';
import { OutputEncoder } from '@/components/shared/OutputEncoder';

export interface FormFieldProps {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly onChange?: (value: string) => void;
  readonly error?: string;
  readonly hint?: string;
  /** Shown inside the box before the input (for example +91). */
  readonly prefix?: string;
  readonly placeholder?: string;
  readonly autoComplete?: string;
  readonly inputMode?: 'text' | 'numeric' | 'tel';
  readonly maxLength?: number;
  readonly disabled?: boolean;
}

/**
 * Class RTM: ST-CUS01-008-FE-04 | US-CUS01-008 | none | criteria none of its own (platform controls apply)
 * @class FormField
 * In plain words: A label, an input with an optional prefix, a hint and an error text.
 * @dependencies none beyond the platform base
 */
export function FormField({ id, label, value, onChange, error, hint, prefix, placeholder, autoComplete, inputMode, maxLength, disabled }: FormFieldProps): ReactElement {
  const note = error ? { id: `${id}-err`, className: 'cx-err', text: error } : hint ? { id: `${id}-hint`, className: 'cx-hint', text: hint } : null;
  return (
    <div className={error ? 'cx-field invalid' : 'cx-field'} id={`field-${id}`}>
      <label className="cx-label" htmlFor={id}>
        <OutputEncoder text={label} />
      </label>
      <div className="cx-input-wrap">
        {prefix ? <span className="cx-prefix">{prefix}</span> : null}
        <input
          className="cx-input"
          id={id}
          name={id}
          value={value}
          placeholder={placeholder}
          autoComplete={autoComplete}
          inputMode={inputMode}
          maxLength={maxLength}
          disabled={disabled}
          readOnly={onChange ? undefined : true}
          onChange={onChange ? (e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value) : undefined}
          aria-invalid={error ? true : false}
          aria-describedby={note?.id}
        />
      </div>
      {note ? (
        <div className={note.className} id={note.id} role={error ? 'alert' : undefined}>
          <OutputEncoder text={note.text} />
        </div>
      ) : null}
    </div>
  );
}
