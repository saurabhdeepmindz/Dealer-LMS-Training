/**
 * @file    text-message.ts
 * @module  LocalStandIns
 * @fix     DEF-PLT-001
 *
 * In plain words: no text message leaves a local run. The words of the message are added to the local file, never the number
 * and never a log, so the one-time code can be read by the person trying the app.
 */
import { appendFile } from 'node:fs/promises';
import { InMemoryTextMessage } from '@libs/messaging';
import type { TextMessageReceipt, TextMessageRequest } from '@libs/messaging';

export class LocalTextMessage extends InMemoryTextMessage {
  constructor(private readonly file: string) {
    super();
    if (typeof file !== 'string' || file.trim() === '') throw new Error('LocalTextMessage: the file of the local messages is needed');
  }

  override async send(request: TextMessageRequest): Promise<TextMessageReceipt> {
    const receipt = await super.send(request);
    await appendFile(this.file, `${request.text}\n`, 'utf8');
    return receipt;
  }
}
