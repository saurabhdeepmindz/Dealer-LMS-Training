/**
 * @file    state-libraries.spec.ts
 * @module  Frontend
 * @tc      structure rules F8 and F9 (owner's instruction of 29 Dec 2026)
 * @status  built
 * @since   2026-12-29
 *
 * In plain words: client state is kept with Zustand, and the backend APIs are called and cached with TanStack Query. The files built
 * before this check do neither; they are listed below and the lists may only get shorter. Never add a file without the owner's yes.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = join(__dirname, '../../..');

const walk = (dir: string): string[] =>
  readdirSync(join(ROOT, dir), { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(`${dir}/${e.name}`) : /\.tsx?$/.test(e.name) ? [`${dir}/${e.name}`] : []);
const FILES = walk('src');
const source = (file: string): string => readFileSync(join(ROOT, file), 'utf8');

export const RULES = {
  /** State outside React is a Zustand store, not a hand-made subscription. */
  handMadeStore: (_file: string, code: string): boolean => /\buseSyncExternalStore\b/.test(code),
  /** A hook that reaches a backend service goes through TanStack Query. */
  hookWithoutQuery: (file: string, code: string): boolean =>
    file.includes('/hooks/') && /from '(@\/features\/[a-z-]+\/services|\.\.\/services)/.test(code) && !/from '@tanstack\/react-query'/.test(code),
  /** A store file is built with Zustand. */
  storeWithoutZustand: (file: string, code: string): boolean => /(\/store\/[^/]+|\.store)\.tsx?$/.test(file) && !/from 'zustand/.test(code),
} as const;

/** Built before 29 Dec 2026 (DEF-CUS-036). */
const OLD: Record<keyof typeof RULES, readonly string[]> = {
  handMadeStore: [
  'src/components/shared/GuideCardSlot/GuideCardSlot.tsx',
  'src/features/auth/components/CodePage/CodePage.tsx',
  'src/features/auth/components/MenuPage/MenuPage.tsx',
  'src/features/auth/components/RegisterPage/RegisterPage.tsx',
  'src/features/auth/hooks/useCountdown.ts',
  'src/features/auth/hooks/useExitSession.ts',
  'src/features/auth/hooks/useIdleTimer.ts',
  'src/features/auth/hooks/useKioskReturn.ts',
  'src/features/auth/hooks/useSession.ts',
  'src/features/programme/hooks/useLesson.ts',
  'src/features/programme/hooks/useProgramme.ts',
  'src/features/programme/hooks/useProgress.ts',
  'src/features/programme/hooks/useSaveTip.ts',
  'src/features/programme/hooks/useStageCompletion.ts',
  'src/features/programme/hooks/useVehicleModels.ts',
  'src/lib/use-hydrating.ts',
  'src/lib/use-text.ts',
  'src/providers/tenant.provider.tsx',
],
  hookWithoutQuery: [
  'src/features/auth/hooks/useConsentNotice.ts',
  'src/features/auth/hooks/useEntry.ts',
  'src/features/auth/hooks/useExitSession.ts',
  'src/features/auth/hooks/useRegister.ts',
  'src/features/auth/hooks/useRequestCode.ts',
  'src/features/auth/hooks/useSession.ts',
  'src/features/auth/hooks/useVerifyCode.ts',
  'src/features/programme/hooks/useLesson.ts',
  'src/features/programme/hooks/useProgramme.ts',
  'src/features/programme/hooks/useProgress.ts',
  'src/features/programme/hooks/useSaveTip.ts',
  'src/features/programme/hooks/useStageCompletion.ts',
  'src/features/programme/hooks/useVehicleModels.ts',
],
  storeWithoutZustand: [
  'src/store/guide-card.store.ts',
  'src/store/language.store.ts',
  'src/store/registration-draft.store.ts',
  'src/store/session.store.ts',
],
};

describe('state libraries: Zustand and TanStack Query', () => {
  it.each(Object.keys(RULES) as Array<keyof typeof RULES>)('%s: no new file breaks the rule, and every listed old file still does', (rule) => {
    const breaking = FILES.filter((file) => RULES[rule](file, source(file))).sort();
    expect(breaking).toEqual([...OLD[rule]].sort());
  });

  it('catches a new hook, store and subscription that skip the libraries', () => {
    expect(RULES.hookWithoutQuery('src/features/x/hooks/useX.ts', "import { XClient } from '@/features/x/services/x.service';")).toBe(true);
    expect(RULES.hookWithoutQuery('src/features/x/hooks/useX.ts', "import { useQuery } from '@tanstack/react-query';\nimport { XClient } from '../services/x.service';")).toBe(false);
    expect(RULES.storeWithoutZustand('src/store/x.store.ts', 'export const x = {};')).toBe(true);
    expect(RULES.storeWithoutZustand('src/store/x.store.ts', "import { create } from 'zustand';")).toBe(false);
    expect(RULES.handMadeStore('src/x.ts', 'useSyncExternalStore(a, b)')).toBe(true);
  });
});
