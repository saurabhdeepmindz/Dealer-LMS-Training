/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/tests/ux/education-tip.ux.spec.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-010-IN-01
 * @story US-CUS03-010
 * @contract none
 * @slice 10  @action new  @kind test
 * @hf HF-CUS-07-lesson-tip-education-know-your-bike.html  (states: main, model-not-covered-general-tips, hindi-text, point-note-open)
 */

import { barProblems, compareWithHf, EXTRA_CLASSES, hindiProblems, IGNORE, keyboardAndWidth, type CheckResult } from './lesson-tip.ux.spec';

/** The states of the Education tip screen that the UX cases name (UX-CUS-07-main, -model-not-covered-general-tips, -hindi-text, -point-note-open). */
export type EducationTipState = 'main' | 'model-not-covered-general-tips' | 'hindi-text' | 'point-note-open';

/** The two sides of the comparison: the built screen and the inner markup of the HF state ('' for the point note, which the HF page opens with a script and has no state for). */
export interface EducationTipWorld {
  built(state: EducationTipState): string;
  reference(state: EducationTipState): string;
  /** Hindi texts that the Hindi state must show, and English texts that it must not show. */
  readonly hindi: readonly string[];
  readonly english: readonly string[];
}

/**
 * Texts of the HF page that are not on the screen on purpose: the models of the chooser (the chooser is closed and its models come from the server), the note on the covered models
 * (a number the tenant owns), the label of general tips, and the counter that the HF page repeats on a line of its own in the general state. In the Hindi state the HF page leaves the counter
 * in English; the screen shows it in Hindi from the text file (accepted difference).
 */
const EDU_IGNORE: readonly RegExp[] = [...IGNORE, /^Which vehicle/, /^Hero (HF|Passion|Glamour|Xtreme)/, /^Another model$/, /^Six models/, /^General tips\.$/, /^Tip 1 of 3$/, /^Tip 1 of 4$/, /^Here are general tips/];
const EDU_CLASSES: readonly string[] = [...EXTRA_CLASSES, 'cx-spot', 'cx-card'];

/**
 * Class RTM: ST-CUS03-010-IN-01 | US-CUS03-010 | none | criteria none of its own (platform controls apply)
 * @class EducationTipUxSpec
 * In plain words: A test that walks the Education tip screen in its four UX states against the HF page: the texts in the order of the page, the class names, the labelled bar, the named red points, the note that opens and closes, the picker, the notice of general tips with no red points, Hindi, a narrow phone and the keyboard. Run on a fake world it must fail when the control it walks is taken away.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class EducationTipUxSpec {
  /** Opens the screen in each state of the UX ids, compares with the HF page and runs the checks of the points, the note, the picker, the general tips, language, width and keyboard. */
  run(world: EducationTipWorld): CheckResult {
    const problems: string[] = [];
    for (const state of ['main', 'model-not-covered-general-tips', 'hindi-text'] as const) {
      problems.push(...this.compare(state, world.built(state), world.reference(state)));
      problems.push(...barProblems(state, world.built(state)), ...keyboardAndWidth(state, world.built(state)));
    }
    problems.push(...this.points(world.built('main')), ...this.picker(world.built('main')), ...this.buttons(world.built('main')));
    problems.push(...this.note(world.built('point-note-open')), ...this.general(world.built('model-not-covered-general-tips')));
    problems.push(...hindiProblems(world.built('hindi-text'), world.hindi, world.english));
    return { ok: problems.length === 0, problems };
  }

  compare(state: EducationTipState, built: string, reference: string): string[] {
    return compareWithHf(state, built, reference, EDU_CLASSES, EDU_IGNORE);
  }

  /** Each red point is a button with a name; a tap target is not a bare mark. */
  points(built: string): string[] {
    const spots = [...built.matchAll(/<button([^>]*class="cx-spot[^"]*"[^>]*)>/g)];
    const bad = spots.filter((m) => !/aria-label="[^"]+"/.test(m[1] ?? ''));
    return [...(spots.length === 0 ? ['main: there is no red point on the picture.'] : []), ...(bad.length > 0 ? [`main: ${bad.length} red point(s) have no name.`] : [])];
  }

  /** The picker is a button that tells whether the chooser is open. */
  picker(built: string): string[] {
    return /<button[^>]*class="cx-link"[^>]*aria-expanded="(true|false)"/.test(built) ? [] : ['main: the picker button does not tell whether the chooser is open.'];
  }

  buttons(built: string): string[] {
    return ['Continue', 'Skip'].filter((l) => !new RegExp(`<button[^>]*>${l}</button>`).test(built)).map((l) => `main: the button ${l} is missing.`);
  }

  /** The open note shows the title and the text of the point as text, has a close button and the tapped point is marked. */
  note(built: string): string[] {
    const problems: string[] = [];
    if (!/<b>Front brake lever\.<\/b> Squeeze it with two fingers\./.test(built)) problems.push('point-note-open: the note of the point is not shown.');
    if (!/<button[^>]*>Close<\/button>/.test(built)) problems.push('point-note-open: the note has no close button.');
    if (!/class="cx-spot on"/.test(built)) problems.push('point-note-open: the tapped red point is not marked.');
    return problems;
  }

  /** General tips have the notice and no red point. */
  general(built: string): string[] {
    const problems: string[] = [];
    if (/class="cx-spot/.test(built)) problems.push('model-not-covered-general-tips: general tips show red points.');
    if (!/class="cx-alert info"/.test(built)) problems.push('model-not-covered-general-tips: the notice of general tips is missing.');
    return problems;
  }
}
