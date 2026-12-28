/**
 * @file    home-model.ts
 * @module  ProgrammeFeature
 * @story   US-CUS03-008
 * @subtask ST-CUS03-008-FE-02
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: works out what the home screen shows from the stage list (API-PRG-01), the progress (API-PRG-02) and the session name: the greeting, one item per stage (the tenant's names and order, the state of the server, the lesson address only when the customer may open the stage), the primary button and the guide line. No stage name is written here; no state is made up by the screen.
 */
import { GuideCardContext } from '@/lib/guide-card/guide-card-context';
import type { TFunction } from '@/lib/use-text';
import { ROUTES, learnLessonPath } from '@/constants/addressMap';
import type { Language, LanguageStore } from '@/store/language.store';
import type { NextStepView, Programme, ProgressView, Stage, StageItem, StageState } from '@/features/programme/types/programme.types';

export interface HomeInput {
  readonly programme: Programme;
  readonly progress: ProgressView;
  readonly name: string | null | undefined;
  readonly language: Language;
  readonly t: TFunction;
}

export type HomeMode = 'first-visit' | 'continue' | 'all-done';

export interface HomeModel {
  readonly greeting: string;
  readonly firstName: string;
  readonly items: readonly StageItem[];
  readonly next: NextStepView;
  readonly mode: HomeMode;
  readonly guide: string;
}

const NONE: NextStepView = { kind: 'none' };

function stateOf(stage: Stage, programme: Programme, progress: ProgressView): { state: StageState; percent: number } {
  const row = progress.stages.find((s) => s.stageId === stage.stageId);
  const state: StageState = row?.state ?? (programme.unlockInOrder ? 'locked' : 'open');
  return { state: !programme.unlockInOrder && state === 'locked' ? 'open' : state, percent: row?.percent ?? 0 };
}

function itemOf(stage: Stage, index: number, before: Stage | undefined, programme: Programme, progress: ProgressView): StageItem {
  const { state, percent } = stateOf(stage, programme, progress);
  const nextHere = progress.next && progress.next.stageId === stage.stageId ? stage.parts.find((p) => p.partId === progress.next!.lessonId) : undefined;
  const lesson = nextHere ?? stage.parts[0];
  const base = { stageId: stage.stageId, number: index + 1, name: stage.name, parts: stage.parts.map((p) => p.name), ...(stage.minutes !== undefined ? { minutes: stage.minutes } : {}), state, percent };
  if (state === 'locked') return { ...base, ...(before ? { blockedBy: before.name } : {}) };
  return lesson ? { ...base, href: learnLessonPath(stage.stageId, lesson.partId) } : base;
}

function nextOf(items: readonly StageItem[], programme: Programme, progress: ProgressView, mode: HomeMode): NextStepView {
  if (mode === 'all-done') {
    if (progress.certificateEarned) return { kind: 'finished', certificateHref: ROUTES.certificate, quizHref: ROUTES.assessment };
    return { kind: 'stage', href: ROUTES.assessment, stageName: items[items.length - 1]?.name ?? '' };
  }
  const n = progress.next;
  const stage = n ? programme.stages.find((s) => s.stageId === n.stageId) : undefined;
  const part = stage?.parts.find((p) => p.partId === n?.lessonId);
  const item = items.find((i) => i.stageId === n?.stageId);
  if (n && part && item && item.state !== 'locked') return { kind: 'lesson', mode: mode === 'first-visit' ? 'start' : 'continue', href: learnLessonPath(n.stageId, part.partId), lessonName: part.name };
  const open = items.find((i) => i.state === 'open' && i.href);
  return open?.href ? { kind: 'stage', href: open.href, stageName: open.name } : NONE;
}

const countWord = (t: TFunction, n: number): string => (n >= 1 && n <= 10 ? t(`home.count.${n}`) : String(n));

function guideOf(m: { items: readonly StageItem[]; mode: HomeMode; firstName: string; progress: ProgressView; t: TFunction }): string {
  const { t, firstName: name, items } = m;
  const open = items.find((i) => i.state === 'open') ?? items[0];
  const withName = (key: string, extra: Record<string, string | number> = {}): string => (name ? t(key, { name, ...extra }) : t(`${key}NoName`, extra));
  const time = open?.minutes ? ` ${t('home.guide.time', { minutes: open.minutes })}` : '';
  if (m.mode === 'all-done') return withName(m.progress.certificateEarned ? 'home.guide.allDone' : 'home.guide.allDoneNoCert', { count: countWord(t, items.length) });
  if (m.mode === 'first-visit') return withName('home.guide.first', { count: countWord(t, items.length), stage: open?.name ?? '' }) + time;
  return open ? withName('home.guide.continue', { stage: open.name }) + time : withName('home.guide.back');
}

/** Builds the whole picture of the home screen. */
export function buildHomeModel({ programme, progress, name, language, t }: HomeInput): HomeModel {
  const stages = programme.stages.filter((s) => !s.hidden).slice().sort((a, b) => a.order - b.order);
  const items = stages.map((s, i) => itemOf(s, i, stages[i - 1], programme, progress));
  const allDone = items.length > 0 && items.every((i) => i.state === 'done');
  const mode: HomeMode = allDone ? 'all-done' : progress.lessonsDone === 0 && progress.stagesStarted === 0 ? 'first-visit' : 'continue';
  const firstName = new GuideCardContext().build({ name, language, text: '' }).firstName;
  const greeting = firstName ? t('home.greeting', { name: firstName }) : t('home.greetingNoName');
  return { greeting, firstName, items, next: nextOf(items, programme, progress, mode), mode, guide: guideOf({ items, mode, firstName, progress, t }) };
}

/** Reads the lists again when the language changes (the names may come in the new language); gives back the way to stop. */
export function reloadOnLanguage(store: Pick<LanguageStore, 'current' | 'subscribe'>, loaders: ReadonlyArray<{ reload: () => Promise<void> }>): () => void {
  let last = store.current();
  return store.subscribe(() => {
    const now = store.current();
    if (now === last) return;
    last = now;
    loaders.forEach((l) => void l.reload());
  });
}
