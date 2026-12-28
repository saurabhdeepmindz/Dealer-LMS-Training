/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/tests/ux/lesson-tip.ux.spec.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-009-IN-01
 * @story US-CUS03-009
 * @contract none
 * @slice 9  @action new  @kind test
 * @hf HF-CUS-06-lesson-tip-awareness.html  (states: main, hindi-text, picture-slow-to-load, skipped-tips-offered-again)
 */

/** The states of the Awareness tip screen that the UX cases name (UX-CUS-06-main, -hindi-text, -picture-slow-to-load, -skipped-tips-offered-again), and a later tip for the back arrow. */
export type LessonTipState = 'main' | 'hindi-text' | 'picture-slow-to-load' | 'skipped-tips-offered-again' | 'later-tip';

/** The two sides of the comparison: the built screen and the inner markup of the HF state ('' for the later tip, which the HF page has no state for). */
export interface LessonTipWorld {
  built(state: LessonTipState): string;
  reference(state: LessonTipState): string;
  /** Hindi texts that the Hindi state must show, and English texts that it must not show. */
  readonly hindi: readonly string[];
  readonly english: readonly string[];
}

export interface CheckResult {
  readonly ok: boolean;
  readonly problems: string[];
}

const ENTITIES: Record<string, string> = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#x27;': "'", '&#39;': "'", '&nbsp;': ' ' };
export const decode = (s: string): string => s.replace(/&(amp|lt|gt|quot|nbsp|#x27|#39);/g, (m) => ENTITIES[m] ?? m);
/** Texts that belong to the prototype page or to a screen of another epic: the avatar letter, the Ask button (EPIC-CUS-04), the guide card strip, the review note and its reference. */
export const IGNORE: readonly RegExp[] = [/^M$/, /^Mitra$/, /^Guide & transcript$/, /^Ask Mitra$/, /^K-[A-Z]\d+$/, /^Sample content/, /^Picture: /];
export const MAX_NARROW = 360;

export const tokens = (html: string): string[] => decode(html.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>/g, '\n')).split('\n').map((t) => t.replace(/\s+/g, ' ').trim()).filter((t) => t.length > 0);
export const plain = (html: string): string => decode(html.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]*>/g, '\n')).replace(/\s+/g, ' ');
export const classesOf = (html: string): string[] => [...html.matchAll(/class="([^"]*)"/g)].flatMap((m) => (m[1] ?? '').split(/\s+/)).filter(Boolean);
/** Classes the page draws that the HF page does not have in this state: the labels for screen readers, and the pieces the HF page shows in another state. */
export const EXTRA_CLASSES: readonly string[] = ['sr-only', 'seen', 'skip', 'on', 'cx-stack'];
/** Accepted difference: the HF Hindi state leaves the label of the AI picture in English (a prototype gap); the screen shows it in Hindi (text file). */
export const HINDI_IGNORE: readonly RegExp[] = [...IGNORE, /^AI-generated picture$/];

/** Every text of the HF state (but the prototype notes) is on the screen in the same order, and the screen uses no class the page does not have. */
export function compareWithHf(state: string, built: string, reference: string, extra: readonly string[] = EXTRA_CLASSES, ignore: readonly RegExp[] = IGNORE): string[] {
  const problems: string[] = [];
  const text = plain(built);
  let at = 0;
  for (const t of tokens(reference).filter((x) => !ignore.some((r) => r.test(x)))) {
    const i = text.indexOf(t, at);
    if (i < 0) problems.push(`${state}: the text "${t}" of the HF page is missing or out of order.`);
    else at = i + t.length;
  }
  const known = new Set([...classesOf(reference), ...extra]);
  for (const c of new Set(classesOf(built))) if (!known.has(c)) problems.push(`${state}: the class ${c} is not on the HF page.`);
  return problems;
}

/** The bar is a progress bar with a value, and each segment has a text label (the colour is not the only sign). */
export function barProblems(state: string, built: string): string[] {
  const problems: string[] = [];
  if (!/role="progressbar"/.test(built) || !/aria-valuenow="\d+"/.test(built)) problems.push(`${state}: the bar is not a progress bar with a value.`);
  const segments = (built.match(/<i class="[^"]*"/g) ?? []).length;
  const labels = (built.match(/<i class="[^"]*"[^>]*><span class="sr-only">[^<]+<\/span><\/i>/g) ?? []).length;
  if (segments === 0 || labels !== segments) problems.push(`${state}: ${segments - labels} of ${segments} segments of the bar have no text label.`);
  return problems;
}

/** No positive tab index, no fixed width wider than a narrow phone. */
export function keyboardAndWidth(state: string, built: string): string[] {
  const problems: string[] = [];
  if (/tabindex="[1-9]/.test(built)) problems.push(`${state}: a positive tab index changes the tab order.`);
  if ([...built.matchAll(/(?:^|[;"\s])(?:min-)?width:\s*(\d+)px/g)].some((m) => Number(m[1]) > MAX_NARROW)) problems.push(`${state}: a fixed width wider than a narrow phone.`);
  return problems;
}

/** Hindi: the Hindi texts show and the English texts of the screen do not. */
export function hindiProblems(out: string, hindi: readonly string[], english: readonly string[]): string[] {
  return [
    ...hindi.filter((h) => !out.includes(h)).map((h) => `hindi-text: the Hindi text "${h}" is missing.`),
    ...english.filter((e) => out.includes(e)).map((e) => `hindi-text: the English text "${e}" is still shown.`),
  ];
}

/**
 * Class RTM: ST-CUS03-009-IN-01 | US-CUS03-009 | none | criteria none of its own (platform controls apply)
 * @class LessonTipUxSpec
 * In plain words: A test that walks the Awareness tip screen in its four UX states against the HF page: the texts in the order of the page, the class names, the labelled bar, the back arrow (the header arrow on the first tip, the arrow of the page on a later tip), the buttons, Hindi, a narrow phone and the keyboard. Run on a fake world it must fail when the control it walks is taken away.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LessonTipUxSpec {
  /** Opens the screen in each state of the UX ids, compares with the HF page and runs the checks of the bar, the back arrow, the buttons, language, width and keyboard. */
  run(world: LessonTipWorld): CheckResult {
    const problems: string[] = [];
    for (const state of ['main', 'picture-slow-to-load', 'skipped-tips-offered-again'] as const) {
      problems.push(...this.compare(state, world.built(state), world.reference(state)));
      problems.push(...barProblems(state, world.built(state)), ...keyboardAndWidth(state, world.built(state)));
    }
    problems.push(...this.buttons(world.built('main'), world.built('skipped-tips-offered-again')));
    problems.push(...this.backArrow(world.built('main'), world.built('later-tip')));
    problems.push(...this.compare('hindi-text', world.built('hindi-text'), world.reference('hindi-text')));
    problems.push(...hindiProblems(world.built('hindi-text'), world.hindi, world.english));
    return { ok: problems.length === 0, problems };
  }

  compare(state: LessonTipState, built: string, reference: string): string[] {
    return compareWithHf(state, built, reference, EXTRA_CLASSES, state === 'hindi-text' ? HINDI_IGNORE : IGNORE);
  }

  /** The tip has Continue and Skip as buttons; the notice of skipped tips has 'Go back to skipped tips' as a button and 'Not now' as a link to the home screen. */
  buttons(main: string, skipped: string): string[] {
    const problems: string[] = [];
    for (const label of ['Continue', 'Skip']) if (!new RegExp(`<button[^>]*>${label}</button>`).test(main)) problems.push(`main: the button ${label} is missing.`);
    if (!/<button[^>]*>Go back to skipped tips<\/button>/.test(skipped)) problems.push('skipped-tips-offered-again: the button Go back to skipped tips is missing.');
    if (!/<a [^>]*href="[^"]+"[^>]*>Not now<\/a>/.test(skipped)) problems.push('skipped-tips-offered-again: Not now is not a link to the home screen.');
    return problems;
  }

  /** On the first tip the arrow of the header is the only one; on a later tip the page draws its own arrow with a name. */
  backArrow(first: string, later: string): string[] {
    const problems: string[] = [];
    if (/class="cx-back"/.test(first)) problems.push('main: the first tip has a back arrow of its own; the arrow of the header is the one.');
    if (!/<button[^>]*class="cx-back"[^>]*aria-label="[^"]+"/.test(later)) problems.push('later-tip: the back arrow has no name or is missing.');
    return problems;
  }
}
