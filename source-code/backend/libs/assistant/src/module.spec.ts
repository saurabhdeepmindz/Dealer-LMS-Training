/**
 * @file    module.spec.ts
 * @module  Assistant
 * @story   US-CUS04-003
 * @status  built
 * @since   2026-12-29
 *
 * In plain words: the assistant module starts when the app gives it its doors.
 */
import 'reflect-metadata';
import { Global, Module } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { describe, expect, it } from 'vitest';
import { TenantContext } from '@libs/database';
import { ASSISTANT_TOKENS, AssistantModule } from './module.js';
import { AssistantMessagesService } from './services/assistant-messages.service.js';
import { QuestionIntakeService } from './services/question-intake.service.js';
import { SpeechIntakeService } from './services/speech-intake.service.js';

const doors = [{ provide: TenantContext, useValue: {} }, ...Object.values(ASSISTANT_TOKENS).map((provide) => ({ provide, useValue: {} }))];

@Global()
@Module({ providers: doors, exports: doors.map((d) => d.provide) })
class Doors {}

describe('AssistantModule', () => {
  it('builds every service it exports from the doors of the app', async () => {
    const ref = await Test.createTestingModule({ imports: [Doors, AssistantModule] }).compile();
    for (const service of [AssistantMessagesService, QuestionIntakeService, SpeechIntakeService]) {
      expect(ref.get(service, { strict: false })).toBeInstanceOf(service);
    }
  });
});
