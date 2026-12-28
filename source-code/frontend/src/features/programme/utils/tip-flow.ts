import type { LessonTip } from '@/features/programme/services/lesson.service';
type BarState = 'seen' | 'skipped' | 'todo';

/**
 * Where the customer is in the tips of one lesson, kept apart from React so each tap can be worked out and tested alone.
 * `marks` has one place for each tip (seen, skipped or not yet); `review` is the notice of skipped tips on the last position; `revisit` is true while the customer goes through skipped tips again.
 */
export interface FlowState {
  readonly position: number;
  readonly marks: readonly BarState[];
  readonly review: boolean;
  readonly revisit: boolean;
  readonly done: boolean;
}

export type BackTarget = { readonly kind: 'leave' } | { readonly kind: 'tip'; readonly state: FlowState };

const markOf = (t: LessonTip): BarState => (t.state === 'seen' ? 'seen' : t.state === 'skipped' ? 'skipped' : 'todo');
const firstWhere = (marks: readonly BarState[], mark: BarState, from = 0): number => marks.findIndex((m, i) => i >= from && m === mark);

/** The start: the first tip not yet seen or skipped; when none is left, the first skipped tip (the customer comes back to finish them); else the first tip. */
export function initFlow(tips: readonly LessonTip[]): FlowState {
  const marks = tips.map(markOf);
  const todo = firstWhere(marks, 'todo');
  const skipped = firstWhere(marks, 'skipped');
  const position = todo >= 0 ? todo : Math.max(skipped, 0);
  return { position, marks, review: false, revisit: todo < 0 && skipped >= 0, done: false };
}

export function isLast(flow: FlowState, total: number): boolean {
  return flow.position >= total - 1;
}

/** The tap on Continue ('seen') or Skip ('skipped'): marks this tip and works out the next place. */
export function step(flow: FlowState, mark: 'seen' | 'skipped'): FlowState {
  const marks = flow.marks.map((m, i) => (i === flow.position ? mark : m));
  const next = { ...flow, marks };
  const anySkipped = marks.includes('skipped');
  if (flow.revisit) {
    const later = firstWhere(marks, 'skipped', flow.position + 1);
    if (later >= 0) return { ...next, position: later };
    return anySkipped ? { ...next, position: marks.length - 1, review: true } : { ...next, done: true };
  }
  if (flow.position < marks.length - 1) return { ...next, position: flow.position + 1 };
  return anySkipped ? { ...next, review: true } : { ...next, done: true };
}

/** 'Go back to skipped tips': the first skipped tip opens; the other marks stay as they are. */
export function goBackToSkipped(flow: FlowState): FlowState {
  return { ...flow, position: Math.max(firstWhere(flow.marks, 'skipped'), 0), review: false, revisit: true };
}

/** The back arrow: on the first tip the customer leaves the lesson, on a later tip the previous tip opens. */
export function backTarget(flow: FlowState): BackTarget {
  if (flow.position <= 0) return { kind: 'leave' };
  return { kind: 'tip', state: { ...flow, position: flow.position - 1, review: false } };
}

/** The numbers of the skipped tips as the customer sees them (from 1). */
export function skippedNumbers(flow: FlowState): number[] {
  return flow.marks.flatMap((m, i) => (m === 'skipped' ? [i + 1] : []));
}
