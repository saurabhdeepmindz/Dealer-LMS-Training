/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/frontend/tests/ux/session-ended.ux.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-009-FE-05
 * @story US-CUS02-009
 * @contract none
 * @slice 9  @action new  @kind test
 * @hf HF-CUS-22-session-ended.html  (states: main, kiosk-with-automatic-return, phone-with-a-come-back-any-time-line)
 */
/** The masker of the platform (LogMasker.maskLine); a fake is used to prove the check fails when the control is gone. */
export interface LineMasker {
  maskLine(line: string): string;
}

/** The walk of the session-ended screen, written as small steps so a fake world and a real browser can both run it. */
export interface BackScenario {
  /** Strings that must never be shown or logged after the end (name, first name, number). */
  readonly personal: readonly string[];
  readonly signedInScreens: readonly string[];
  end(): Promise<void>;
  guardBack(): () => void;
  pressBack(): void;
  landedOn(): string | undefined;
  /** The markup of a screen by address. */
  screenOf(path: string): string;
}

export interface CheckResult {
  readonly ok: boolean;
  readonly problems: string[];
}

export interface ScanResult {
  /** Line numbers (from 1) of lines that hold a number or a name in the clear; the lines themselves are never repeated. */
  readonly findings: number[];
}

const MOBILE = /(?:\+?91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}\b|\b[6-9]\d{9}\b/;

/**
 * Class RTM: ST-CUS02-009-FE-05 | US-CUS02-009 | none | criteria AC-SEC-CUS-22-03
 * @class SessionEndedUxCheck
 * @owasp A09 AC-SEC-CUS-22-03
 * Control (A09): The log of the session-ended screen test has no mobile number or name in the clear [Reuse LogMasker.mask (LLD-EPIC-PLT-01)]
 * In plain words: A test that walks the session-ended screen from end to end: end the session, press Back, read the log.
 * @dependencies LogMasker.mask (LLD-EPIC-PLT-01, ST-PLT01-011-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SessionEndedUxCheck {
  constructor(private readonly masker: LineMasker) {}

  /** Mask every line of the test-run log with the platform masker, then look for a mobile number or a name that is still there. */
  scanLogs(lines: readonly string[], names: readonly string[]): ScanResult {
    const findings: number[] = [];
    lines.forEach((raw, i) => {
      const line = this.masker.maskLine(raw);
      const lower = line.toLowerCase();
      const leaked = MOBILE.test(line) || names.some((n) => n.length > 0 && lower.includes(n.toLowerCase()));
      if (leaked) findings.push(i + 1);
    });
    return { findings };
  }

  /** End the session, press Back: the customer must land on the welcome or the ended screen, which holds no name and no number. */
  async checkBackButton(w: BackScenario): Promise<CheckResult> {
    const problems: string[] = [];
    await w.end();
    const stop = w.guardBack();
    w.pressBack();
    stop();
    const landed = w.landedOn();
    if (landed === undefined) problems.push('Back did not take the customer to the welcome or the ended screen.');
    else if (w.signedInScreens.includes(landed)) problems.push('Back showed a signed-in screen.');
    else if (landed !== '/' && landed !== '/ended') problems.push('Back did not land on the welcome screen.');
    const shown = w.screenOf(landed ?? w.signedInScreens[0] ?? '/');
    if (w.personal.some((p) => p.length > 0 && shown.includes(p))) problems.push('The screen after Back shows a name or a number.');
    return { ok: problems.length === 0, problems };
  }
}
