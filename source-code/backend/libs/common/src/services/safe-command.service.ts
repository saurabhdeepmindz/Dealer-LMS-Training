/**
 * @file    safe-command.service.ts
 * @module  Common
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/services/safe-command.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-002-BE-06
 * @story   US-PLT01-002
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SafeCommand: run. Input: only well-formed data, hostile text stays text. In plain words: Only way to start a program; the program and its arguments are on a fixed list.
 */

import { execFile } from 'node:child_process';

/** What the program wrote. The runner never uses a shell. */
export interface CommandResult {
  readonly stdout: string;
}
export type CommandRunner = (
  file: string,
  args: readonly string[],
  options: { readonly shell: false; readonly timeout: number; readonly maxBuffer: number; readonly env: Readonly<Record<string, string>> },
) => Promise<CommandResult>;

/** One command of the list: the file and the arguments are fixed; each value has a list or a pattern. */
export interface CommandParam {
  readonly allowed?: readonly string[];
  readonly pattern?: RegExp;
}
export interface CommandSpec {
  readonly file: string;
  readonly fixedArgs: readonly string[];
  readonly params?: Readonly<Record<string, CommandParam>>;
  readonly timeoutMs?: number;
}

const DEFAULT_TIMEOUT_MS = 10_000;
const MAX_BUFFER = 1_048_576;

/** The only way the platform starts a program: execFile, which does not use a shell. */
const defaultRunner: CommandRunner = (file, args, options) =>
  new Promise((resolve, reject) => {
    execFile(file, [...args], { ...options, windowsHide: true }, (error, stdout) => (error ? reject(error) : resolve({ stdout: String(stdout) })));
  });

/**
 * SafeCommand: run. Input: only well-formed data, hostile text stays text.
 * In plain words: Only way to start a program; the program and its arguments are on a fixed list.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-002 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-002-BE-06
 * @story    US-PLT01-002
 * @subtask  ST-PLT01-002-BE-06
 * @contract none
 * @ac       AC-US-PLT01-002-05
 * @dependencies none (framework only)
 */
export class SafeCommand {
  constructor(
    private readonly commands: Readonly<Record<string, CommandSpec>>,
    private readonly runner: CommandRunner = defaultRunner,
  ) {
    for (const [name, spec] of Object.entries(commands)) SafeCommand.assertSpec(name, spec);
  }

  /**
   * SafeCommand.run: no operating-system command from input; fixed or listed arguments only
   * In plain words: starts a command from the fixed list, with no shell; the file and the fixed arguments are fixed and each
   * extra value must be on its allowed list or match its pattern and must not look like an option.
   *
   * @story    US-PLT01-002
   * @subtask  ST-PLT01-002-BE-06
   * @contract none
   * @ac       AC-US-PLT01-002-05
   */
  async run(name: string, values: Readonly<Record<string, unknown>> = {}): Promise<string> {
    const spec = Object.hasOwn(this.commands, name) ? this.commands[name] : undefined;
    if (!spec) throw new Error('SafeCommand: that command is not allowed');
    const params = spec.params ?? {};
    for (const key of Object.keys(values)) if (!Object.hasOwn(params, key)) throw new Error('SafeCommand: a value is not expected');
    const args = [...spec.fixedArgs];
    for (const [key, rule] of Object.entries(params)) args.push(SafeCommand.checked(key, rule, values[key]));
    try {
      const out = await this.runner(spec.file, args, { shell: false, timeout: spec.timeoutMs ?? DEFAULT_TIMEOUT_MS, maxBuffer: MAX_BUFFER, env: { PATH: '/usr/bin:/bin' } });
      return out.stdout;
    } catch {
      throw new Error('SafeCommand: the command failed');
    }
  }

  private static checked(key: string, rule: CommandParam, value: unknown): string {
    if (typeof value !== 'string' || value === '' || value.includes('\u0000')) throw new Error(`SafeCommand: value "${key}" is missing or not text`);
    if (rule.allowed) {
      if (!rule.allowed.includes(value)) throw new Error(`SafeCommand: value "${key}" is not on the allowed list`);
      return value;
    }
    if (value.startsWith('-') || /[\r\n]/.test(value) || !rule.pattern?.test(value)) throw new Error(`SafeCommand: value "${key}" is not allowed`);
    return value;
  }

  private static assertSpec(name: string, spec: CommandSpec): void {
    if (!/^(\/|[A-Za-z]:[\\/])/.test(spec.file)) throw new Error(`SafeCommand: "${name}" needs a full path to the program`);
    for (const [key, rule] of Object.entries(spec.params ?? {})) {
      if (!rule.allowed && !rule.pattern) throw new Error(`SafeCommand: value "${key}" of "${name}" needs an allowed list or a pattern`);
    }
  }
}
