/**
 * @file    safe-command.service.spec.ts
 * @module  Common
 * @story   US-PLT01-002
 * @subtask ST-PLT01-002-BE-06
 * @tc      TC-PLT01-002-S05
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: an operating-system command starts only from a fixed list, with no shell; the file is fixed, the fixed
 * arguments are fixed and each extra value must be on its list or match its pattern and cannot look like an option.
 */
import { describe, expect, it } from 'vitest';
import { SafeCommand } from './safe-command.service.js';
import type { CommandRunner } from './safe-command.service.js';

const calls: { file: string; args: readonly string[]; shell: unknown; timeout: unknown }[] = [];
const fake: CommandRunner = async (file, args, options) => {
  calls.push({ file, args, shell: (options as { shell?: unknown }).shell, timeout: options.timeout });
  return { stdout: 'ok' };
};
const registry = {
  resize: {
    file: '/usr/bin/convert',
    fixedArgs: ['-resize', '200x200'],
    params: { input: { pattern: /^[A-Za-z0-9_-]{1,40}\.png$/ }, format: { allowed: ['png', 'jpg'] } },
  },
} as const;
const cmd = () => new SafeCommand(registry, fake);

describe('SafeCommand', () => {
  it('runs a listed command with the fixed file and fixed arguments, then each checked value, and never through a shell', async () => {
    calls.length = 0;
    expect(await cmd().run('resize', { input: 'photo_1.png', format: 'jpg' })).toBe('ok');
    expect(calls[0]).toEqual({ file: '/usr/bin/convert', args: ['-resize', '200x200', 'photo_1.png', 'jpg'], shell: false, timeout: 10_000 });
  });

  it('refuses a command name that is not on the list (including prototype names)', async () => {
    for (const name of ['rm', 'resize ', '../resize', 'constructor', '__proto__', 'toString']) {
      await expect(cmd().run(name, {})).rejects.toThrow('not allowed');
    }
  });

  it.each([
    ['a shell separator', 'a.png; rm -rf /'],
    ['a pipe', 'a.png | cat'],
    ['a back-tick', '`id`.png'],
    ['a dollar substitution', '$(id).png'],
    ['an option', '-oops.png'],
    ['a path part', '../a.png'],
    ['a new line', 'a.png\nb'],
    ['a null byte', 'a\u0000.png'],
    ['a value that is not text', 5],
  ])('refuses a value with %s', async (_n, value) => {
    await expect(cmd().run('resize', { input: value as never, format: 'png' })).rejects.toThrow();
  });

  it('refuses a value that is not on the allowed list, a missing value and an extra value', async () => {
    await expect(cmd().run('resize', { input: 'a.png', format: 'gif' })).rejects.toThrow();
    await expect(cmd().run('resize', { input: 'a.png' })).rejects.toThrow();
    await expect(cmd().run('resize', { input: 'a.png', format: 'png', extra: 'x' })).rejects.toThrow();
  });

  it('does not run anything when a value is refused', async () => {
    calls.length = 0;
    await expect(cmd().run('resize', { input: 'x; y', format: 'png' })).rejects.toThrow();
    expect(calls).toHaveLength(0);
  });

  it('refuses a registry that is unsafe: relative file, no rule for a value, an option-like value is fine only when it is on an allowed list', () => {
    expect(() => new SafeCommand({ a: { file: 'convert', fixedArgs: [] } })).toThrow();
    expect(() => new SafeCommand({ a: { file: '/bin/x', fixedArgs: [], params: { p: {} } } })).toThrow();
    expect(() => new SafeCommand({ a: { file: '/bin/x', fixedArgs: [], params: { p: { allowed: ['-v'] } } } })).not.toThrow();
  });

  it('hides what the command wrote when it fails and keeps the message fixed', async () => {
    const failing: CommandRunner = async () => {
      throw Object.assign(new Error('boom password=hunter2'), { stderr: 'secret detail' });
    };
    const err = await new SafeCommand(registry, failing).run('resize', { input: 'a.png', format: 'png' }).catch((e: Error) => e);
    expect((err as Error).message).toBe('SafeCommand: the command failed');
    expect((err as Error).message).not.toContain('hunter2');
  });

  it('really starts the program without a shell: a value with a separator is one plain argument', async () => {
    const real = new SafeCommand({
      echo: { file: process.execPath, fixedArgs: ['-e', 'process.stdout.write(process.argv[1])', '--'], params: { text: { pattern: /^[A-Za-z0-9 ;|&$-]{1,40}$/ } } },
    });
    await expect(real.run('echo', { text: 'a; echo pwned | cat $HOME' })).resolves.toBe('a; echo pwned | cat $HOME');
  });
});
