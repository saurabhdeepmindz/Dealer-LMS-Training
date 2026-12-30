/**
 * @file    state-libraries.spec.ts
 * @module  Frontend
 * @tc      structure rules F8 and F9 (owner's instruction of 29 Dec 2026)
 * @fix     DEF-CUS-036
 * @status  built
 * @since   2026-12-29
 *
 * In plain words: server data is read and saved with TanStack Query and shared client state is kept with Zustand. No file of the
 * front end may do either by hand. There is no list of exceptions. A text check cannot see every way of sharing state by hand
 * (a changeable module variable, for example); review covers that.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = join(__dirname, '../../..');

const walk = (dir: string): string[] =>
  readdirSync(join(ROOT, dir), { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(`${dir}/${e.name}`) : /\.tsx?$/.test(e.name) ? [`${dir}/${e.name}`] : []);
const FILES = walk('src');
/** The code without its comments: a rule is about what runs, not about what is written about it. */
const code = (text: string): string => text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
const source = (file: string): string => code(readFileSync(join(ROOT, file), 'utf8'));

const SERVICE_IMPORT = /^import\s+(?!type\b)[^;]*?from\s+'(?:@\/features\/[a-z-]+\/services|\.\.\/services)\/[^']+'/m;
/** A service made by hand, also when its class comes through a feature's public door. */
const MADE_BY_HAND = /new\s+(?!ApiClient\b|QueryClient\b)[A-Z]\w*(Api|Client)\(/;
const inServices = (file: string): boolean => /\/services\//.test(file);

export const RULES = {
  /** A component, page or provider reaches a service only through a hook. */
  serviceOutsideHook: (file: string, text: string): boolean => !inServices(file) && !file.includes('/hooks/') && (SERVICE_IMPORT.test(text) || MADE_BY_HAND.test(text)),
  /** A hook that reaches a service goes through TanStack Query. */
  hookWithoutQuery: (file: string, text: string): boolean =>
    // useRead (hooks/useProgramme) is the screens' wrapper of useQuery
    file.includes('/hooks/') && SERVICE_IMPORT.test(text) && !/from\s+'@tanstack\/react-query'|import\s+\{[^}]*\buseRead\b/.test(text),
  /** One way to the server: the API client, used by the services. */
  requestByHand: (file: string, text: string): boolean =>
    !inServices(file) && file !== 'src/lib/api-client.ts' && /\bfetch\(|new\s+ApiClient\b|new\s+XMLHttpRequest|\bsendBeacon\(/.test(text),
  /** State outside React is a Zustand store, not a hand-made subscription. */
  handMadeStore: (_file: string, text: string): boolean => /\buseSyncExternalStore\b|\blisteners\b/.test(text),
  /** A store file is built with Zustand. */
  storeWithoutZustand: (file: string, text: string): boolean => /(\/store\/[^/]+|\.store)\.tsx?$/.test(file) && !/from\s+'zustand/.test(text),
  /** A full page load happens in one place, so that a screen cannot drop the data cache by accident or keep it at an end. */
  pageLoadOutsideNavigation: (file: string, text: string): boolean =>
    file !== 'src/lib/navigation.ts' && /\blocation\.(assign|replace|reload)\(|\blocation(\.href)?\s*=[^=]/.test(text),
} as const;

const BROKEN: Record<keyof typeof RULES, readonly [string, string]> = {
  serviceOutsideHook: ['src/features/x/components/X/X.tsx', "import { XApi } from '@/features/x/services/x.service';"],
  hookWithoutQuery: ['src/features/x/hooks/useX.ts', "import { XApi } from '../services/x.service';"],
  requestByHand: ['src/features/x/hooks/useX.ts', "useEffect(() => { void fetch('/api/x'); }, []);"],
  handMadeStore: ['src/x.ts', 'const listeners = new Set<() => void>();'],
  storeWithoutZustand: ['src/store/x.store.ts', 'export const x = {};'],
  pageLoadOutsideNavigation: ['src/features/x/components/X/X.tsx', "window.location.assign('/home');"],
};
const names = Object.keys(RULES) as Array<keyof typeof RULES>;

describe('state libraries: Zustand and TanStack Query', () => {
  it.each(names)('%s: no file of the front end breaks the rule', (rule) => {
    expect(FILES.filter((file) => RULES[rule](file, source(file))).sort()).toEqual([]);
  });

  it.each(names)('%s: the rule fails on a sample that breaks it', (rule) => {
    const [file, text] = BROKEN[rule];
    expect(RULES[rule](file, code(text))).toBe(true);
  });

  it('a type import of a service, and a hook that uses TanStack Query, are not breaks', () => {
    expect(RULES.serviceOutsideHook('src/features/x/components/X/X.tsx', "import type { XApi } from '@/features/x/services/x.service';")).toBe(false);
    expect(RULES.hookWithoutQuery('src/features/x/hooks/useX.ts', "import { useQuery } from '@tanstack/react-query';\nimport { XApi } from '../services/x.service';")).toBe(false);
    expect(RULES.storeWithoutZustand('src/store/x.store.ts', "import { createStore } from 'zustand/vanilla';")).toBe(false);
  });
});
