/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/tests/ux/home.ux.spec.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-008-IN-01
 * @story US-CUS03-008
 * @contract none
 * @slice 8  @action new  @kind test
 * @hf HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html  (states: main, first-visit, all-stages-done, s-3-6-10-and-15-stages, hindi-text)
 */

/** The states of the home screen that the UX cases name (UX-CUS-05-main, -first-visit, -all-stages-done, UX-CUS-49-s-3-6-10-and-15-stages, UX-CUS-05-hindi-text). */
export type HomeState = 'main' | 'first-visit' | 'all-stages-done' | 'many-stages' | 'hindi-text';

/**
 * The two sides of the comparison, so a fake world and a real browser can both run the walk: the built screen and the HF page (the inner markup of the state; for many-stages the
 * whole source of the page on how the screens grow, because its list is drawn by a script).
 */
export interface HomeWorld {
  built(state: HomeState): string;
  reference(state: HomeState): string;
  /** Hindi texts that the Hindi state must show, and English texts of the screen that it must not show. */
  readonly hindi: readonly string[];
  readonly english: readonly string[];
}

export interface CheckResult {
  readonly ok: boolean;
  readonly problems: string[];
}

const ENTITIES: Record<string, string> = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#x27;': "'", '&#39;': "'", '&nbsp;': ' ' };
const decode = (s: string): string => s.replace(/&(amp|lt|gt|quot|nbsp|#x27|#39);/g, (m) => ENTITIES[m] ?? m);
/** Texts that belong to the prototype page or to a screen of another epic, not to this screen: the avatar letter (decoration), the Ask button (EPIC-CUS-04) and the name of the certificate on its button (the owner has not named it; the screen says 'See my certificate'). */
const IGNORE: readonly RegExp[] = [/^M$/, /^Ask Mitra$/, /^See my .* certificate$/, /^K-D\d+$/, /^The number of stages/, /^Sample content/];
const FOLD_LABELS: readonly string[] = ['Completed stages (', 'Your next stage', 'Coming up (', 'Show all ', 'cx-link sdone', 'cx-link sall', 'cb-stack', 'cx-eyebrow'];
const MAX_NARROW = 360;

const tokens = (html: string): string[] => decode(html.replace(/<[^>]*>/g, '\n')).split('\n').map((t) => t.replace(/\s+/g, ' ').trim()).filter((t) => t.length > 0);
const plain = (html: string): string => decode(html.replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ');
const classesOf = (html: string): string[] => [...html.matchAll(/class="([^"]*)"/g)].flatMap((m) => (m[1] ?? '').split(/\s+/)).filter(Boolean);

/**
 * Class RTM: ST-CUS03-008-IN-01 | US-CUS03-008 | none | criteria none of its own (platform controls apply)
 * @class HomeUxSpec
 * In plain words: A test that walks the home screen in its five UX states against the HF pages: the texts in the order of the page, the class names, the folded list, Hindi, a narrow phone and the keyboard; it checks that a locked card is not a link. Run on a fake world it must fail when the control it walks is taken away.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class HomeUxSpec {
  /** Opens the screen in each state of the UX ids, compares with the HF page and runs the checks of language, width, keyboard and locked cards. */
  run(world: HomeWorld): CheckResult {
    const problems: string[] = [];
    for (const state of ['main', 'first-visit', 'all-stages-done'] as const) {
      problems.push(...this.compare(state, world.built(state), world.reference(state)));
      problems.push(...this.lockedAreNotLinks(state, world.built(state)));
      problems.push(...this.keyboard(state, world.built(state)));
      problems.push(...this.narrow(state, world.built(state)));
    }
    problems.push(...this.fold(world.built('many-stages'), world.reference('many-stages')));
    problems.push(...this.hindi(world));
    return { ok: problems.length === 0, problems };
  }

  /** Every text of the HF page (but the prototype notes) is on the screen in the same order, and the screen uses no class the page does not have. */
  compare(state: HomeState, built: string, reference: string): string[] {
    const problems: string[] = [];
    const text = plain(built);
    let at = 0;
    for (const t of tokens(reference).filter((x) => !IGNORE.some((r) => r.test(x)))) {
      const i = text.indexOf(t, at);
      if (i < 0) problems.push(`${state}: the text "${t}" of the HF page is missing or out of order.`);
      else at = i + t.length;
    }
    const known = new Set([...classesOf(reference), 'sr-only']);
    for (const c of new Set(classesOf(built))) if (!known.has(c)) problems.push(`${state}: the class ${c} is not on the HF page.`);
    const count = (h: string): number => (h.match(/class="cx-stage /g) ?? []).length;
    if (count(built) !== count(reference)) problems.push(`${state}: ${count(built)} stage cards, the HF page has ${count(reference)}.`);
    return problems;
  }

  /** A locked card has no address and no link tag. */
  lockedAreNotLinks(state: HomeState, built: string): string[] {
    const locked = [...built.matchAll(/<(\w+)([^>]*class="cx-stage locked"[^>]*)>/g)];
    const bad = locked.filter((m) => m[1] === 'a' || /href=/.test(m[2] ?? ''));
    return bad.length > 0 ? [`${state}: a locked card is a link.`] : [];
  }

  /** A locked card can be reached and pressed with the keyboard; no card jumps the tab order. */
  keyboard(state: HomeState, built: string): string[] {
    const problems: string[] = [];
    for (const m of built.matchAll(/<div([^>]*class="cx-stage locked"[^>]*)>/g)) {
      if (!/role="button"/.test(m[1] ?? '') || !/tabindex="0"/.test(m[1] ?? '')) problems.push(`${state}: a locked card cannot be reached with the keyboard.`);
    }
    if (/tabindex="[1-9]/.test(built)) problems.push(`${state}: a positive tab index changes the tab order.`);
    return problems;
  }

  /** No inline width above the width of a narrow phone. */
  narrow(state: HomeState, built: string): string[] {
    const wide = [...built.matchAll(/(?:^|[;"\s])(?:min-)?width:\s*(\d+)px/g)].some((m) => Number(m[1]) > MAX_NARROW);
    return wide ? [`${state}: a fixed width wider than a narrow phone.`] : [];
  }

  /** The folded list of more than four stages has the labels and the classes of the page on how the screens grow. */
  fold(built: string, source: string): string[] {
    return FOLD_LABELS.filter((l) => !source.includes(l) || !built.includes(l)).map((l) => `many-stages: "${l}" is not on both the page and the screen.`);
  }

  /** Hindi: the Hindi texts show and the English texts of the screen do not. */
  hindi(world: HomeWorld): string[] {
    const out = world.built('hindi-text');
    return [
      ...world.hindi.filter((h) => !out.includes(h)).map((h) => `hindi-text: the Hindi text "${h}" is missing.`),
      ...world.english.filter((e) => out.includes(e)).map((e) => `hindi-text: the English text "${e}" is still shown.`),
    ];
  }
}
