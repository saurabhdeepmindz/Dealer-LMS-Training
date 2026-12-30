'use client';

/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/components/shared/ComingSoon/ComingSoon.tsx
 * @lld-synced v0.1
 * @file    ComingSoon.tsx
 * @module  Frontend
 * @story   US-CUS03-011
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * The one placeholder for a part a later release builds (skill check-hf-fidelity). In plain words: it names the part, says it is coming and leads back.
 * @hf      none (no mock-up: a placeholder until the real screen is built)
 */
import { AppLink } from '@/components/ui/AppLink';
import type { ReactElement } from 'react';
import { ROUTES } from '@/constants/addressMap';
import { makeText, useLanguage } from '@/lib/use-text';
import { languageStore, type LanguageStore } from '@/store/language.store';

export interface ComingSoonProps {
  /** The part asked for, from the address; only the known names are shown, never the text of the address. */
  readonly feature?: string;
  readonly store?: LanguageStore;
}

const KNOWN: readonly string[] = ['quiz'];

export function ComingSoon({ feature, store = languageStore }: ComingSoonProps): ReactElement {
  const language = useLanguage(store);
  const t = makeText({ current: () => language });
  const name = t(`comingSoon.feature.${feature !== undefined && KNOWN.includes(feature) ? feature : 'other'}`);
  return (
    <>
      <div className="cx-body">
        <h1 className="cx-title">{name}</h1>
        <p className="cx-sub">{t('comingSoon.heading')}</p>
        <p className="cx-note">{t('comingSoon.body')}</p>
      </div>
      <div className="cx-action">
        <AppLink className="cx-btn" href={ROUTES.home}>{t('comingSoon.back')}</AppLink>
      </div>
    </>
  );
}
