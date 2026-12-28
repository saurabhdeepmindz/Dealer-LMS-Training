/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/tests/ux/guide-card-slot.ux.spec.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-012-IN-02
 * @story US-CUS03-012
 * @contract none
 * @slice 12  @action new  @kind test
 * @hf HF-CUS-05-home-the-three-stages.html, HF-CUS-06-lesson-tip-awareness.html, HF-CUS-07-lesson-tip-education-know-your-bike.html, HF-CUS-08-stage-complete.html  (states: guide-card-line, guide-card-line, guide-card-line, guide-card-line)
 */

/** The four screens that show the guide card line (HF-CUS-05, 06, 07, 08). */
export type GuideScreen = 'home' | 'tip-awareness' | 'tip-education' | 'complete';

/** The two sides of the comparison: the built slot (in a language) and the HF page (the inner markup of its main state). */
export interface GuideWorld {
  built(screen: GuideScreen, language: 'en' | 'hi'): string;
  reference(screen: GuideScreen): string;
  /** Hindi labels the Hindi strip must show, and English labels that it must not show. */
  readonly hindi: readonly string[];
  readonly english: readonly string[];
}

export interface CheckResult {
  readonly ok: boolean;
  readonly problems: string[];
}

const ENTITIES: Record<string, string> = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#x27;': "'", '&#39;': "'", '&nbsp;': ' ' };
const decode = (s: string): string => s.replace(/&(amp|lt|gt|quot|nbsp|#x27|#39);/g, (m) => ENTITIES[m] ?? m);
const tokens = (html: string): string[] => decode(html.replace(/<[^>]*>/g, '\n')).split('\n').map((t) => t.replace(/\s+/g, ' ').trim()).filter((t) => t.length > 0);
const plain = (html: string): string => decode(html.replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ');
const classesOf = (html: string): string[] => [...html.matchAll(/class="([^"]*)"/g)].flatMap((m) => (m[1] ?? '').split(/\s+/)).filter(Boolean);
const STRIPS: readonly GuideScreen[] = ['tip-awareness', 'tip-education'];
const SCREENS: readonly GuideScreen[] = ['home', 'tip-awareness', 'tip-education', 'complete'];

/**
 * Class RTM: ST-CUS03-012-IN-02 | US-CUS03-012 | none | criteria none of its own (platform controls apply)
 * @class GuideCardSlotUxSpec
 * In plain words: A test that walks the guide card line of the four screens against the HF pages, in English and Hindi: the texts and classes of the line, the sound and expand controls with labels, the subtitle line that is always on, and no mobile number. Run on a fake world it must fail when the control it walks is taken away.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class GuideCardSlotUxSpec {
  /** Walks each screen in English, then the Hindi strips. */
  run(world: GuideWorld): CheckResult {
    const problems: string[] = [];
    for (const screen of SCREENS) {
      const line = this.lineOf(world.built(screen, 'en'));
      problems.push(...this.compareLine(screen, line, this.lineOf(world.reference(screen))));
      if (/\d{10}/.test(line)) problems.push(`${screen}: the line shows a number.`);
      if (STRIPS.includes(screen)) problems.push(...this.controls(screen, line));
    }
    problems.push(...this.hindi(world));
    return { ok: problems.length === 0, problems };
  }

  /** The guide line of a page: the whole element of class cx-guide (the strip) or cx-asst (the assistant card), found by counting its div tags; empty when there is none. */
  lineOf(html: string): string {
    const start = html.search(/<div class="cx-(guide|asst)[ "]/);
    if (start < 0) return '';
    let depth = 0;
    for (const m of html.slice(start).matchAll(/<div\b|<\/div>/g)) {
      depth += m[0] === '</div>' ? -1 : 1;
      if (depth === 0) return html.slice(start, start + (m.index ?? 0) + m[0].length);
    }
    return html.slice(start);
  }

  /** Every text of the HF line is in the built line in the same order, and the built line uses no class the HF line does not have. */
  compareLine(screen: GuideScreen, built: string, reference: string): string[] {
    const problems: string[] = [];
    if (built === '') return [`${screen}: the guide line is not on the screen.`];
    const text = plain(built);
    let at = 0;
    for (const t of tokens(reference)) {
      const i = text.indexOf(t, at);
      if (i < 0) problems.push(`${screen}: the text "${t}" of the HF line is missing or out of order.`);
      else at = i + t.length;
    }
    const known = new Set(classesOf(reference));
    for (const c of new Set(classesOf(built))) if (!known.has(c)) problems.push(`${screen}: the class ${c} is not on the HF line.`);
    return problems;
  }

  /** The strip has a labelled sound button, a labelled expand control and a subtitle line that is always shown. */
  controls(screen: GuideScreen, line: string): string[] {
    const problems: string[] = [];
    const sound = line.match(/<button[^>]*data-snd[^>]*>/)?.[0];
    if (!sound || !/aria-label="[^"]+"/.test(sound)) problems.push(`${screen}: the sound button is missing or has no label.`);
    const others = [...line.matchAll(/<(?:button|a)\b[^>]*class="cx-iconbtn"[^>]*>/g)].map((m) => m[0]).filter((t) => !t.includes('data-snd'));
    if (others.length === 0 || !others.every((t) => /aria-label="[^"]+"/.test(t))) problems.push(`${screen}: the expand control is missing or has no label.`);
    if (!/<small>[^<]+<\/small>/.test(line)) problems.push(`${screen}: the subtitle line is missing; subtitles are always on.`);
    return problems;
  }

  /** The Hindi strip shows the Hindi labels and none of the English ones. */
  hindi(world: GuideWorld): string[] {
    const out = SCREENS.map((s) => this.lineOf(world.built(s, 'hi'))).join(' ');
    return [
      ...world.hindi.filter((h) => !out.includes(h)).map((h) => `hindi: the Hindi text "${h}" is missing.`),
      ...world.english.filter((e) => out.includes(e)).map((e) => `hindi: the English text "${e}" is still shown.`),
    ];
  }
}
