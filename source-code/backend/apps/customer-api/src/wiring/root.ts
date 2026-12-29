/**
 * @file    root.ts
 * @module  CustomerApi
 * @fix     DEF-PLT-001
 *
 * In plain words: the module the customer API starts from. It hands every composed part to Nest under the name the
 * controllers and the library modules ask for, and adds the identity and programme routes to the customer API module.
 */
import { Module } from '@nestjs/common';
import type { DynamicModule, InjectionToken } from '@nestjs/common';
import { CustomerApiModule } from '../module.js';
import { ConsentController } from '../controllers/identity/consent.controller.js';
import { EntryController } from '../controllers/identity/entry.controller.js';
import { OneTimeCodeController } from '../controllers/identity/one-time-code.controller.js';
import { ProfileController } from '../controllers/identity/profile.controller.js';
import { RegistrationController } from '../controllers/identity/registration.controller.js';
import { SessionEndController } from '../controllers/identity/session-end.controller.js';
import { SessionController } from '../controllers/identity/session.controller.js';
import { SignInController } from '../controllers/identity/sign-in.controller.js';
import { TokenRefreshController } from '../controllers/identity/token-refresh.controller.js';
import { LessonController } from '../controllers/programme/lesson.controller.js';
import { ProgrammeController } from '../controllers/programme/programme.controller.js';
import { ProgressSaveController } from '../controllers/programme/progress-save.controller.js';
import { ProgressController } from '../controllers/programme/progress.controller.js';
import { StageCompletionController } from '../controllers/programme/stage-completion.controller.js';
import { VehicleModelController } from '../controllers/programme/vehicle-model.controller.js';
import { CodeRequestTransformer } from '../transformer/code-request.transformer.js';
import { ConsentChoicesTransformer } from '../transformer/consent-choices.transformer.js';
import { ConsentNoticeTransformer } from '../transformer/consent-notice.transformer.js';
import { CustomerSessionTransformer } from '../transformer/customer-session.transformer.js';
import { EntryTransformer } from '../transformer/entry.transformer.js';
import { LessonTransformer } from '../transformer/lesson.transformer.js';
import { ProfileLanguageTransformer } from '../transformer/profile-language.transformer.js';
import { ProgrammeTransformer } from '../transformer/programme.transformer.js';
import { ProgressSaveTransformer } from '../transformer/progress-save.transformer.js';
import { ProgressTransformer } from '../transformer/progress.transformer.js';
import { RegistrationTransformer } from '../transformer/registration.transformer.js';
import { SessionReadTransformer } from '../transformer/session-read.transformer.js';
import { StageCompletionTransformer } from '../transformer/stage-completion.transformer.js';
import { VehicleModelTransformer } from '../transformer/vehicle-model.transformer.js';

const CONTROLLERS = [ConsentController, EntryController, OneTimeCodeController, ProfileController, RegistrationController, SessionEndController, SessionController, SignInController, TokenRefreshController, LessonController, ProgrammeController, ProgressSaveController, ProgressController, StageCompletionController, VehicleModelController];
const TRANSFORMERS = [CodeRequestTransformer, ConsentChoicesTransformer, ConsentNoticeTransformer, CustomerSessionTransformer, EntryTransformer, LessonTransformer, ProfileLanguageTransformer, ProgrammeTransformer, ProgressSaveTransformer, ProgressTransformer, RegistrationTransformer, SessionReadTransformer, StageCompletionTransformer, VehicleModelTransformer];

@Module({})
class CustomerApiParts {}

@Module({})
export class CustomerApiRoot {
  static with(parts: ReadonlyArray<readonly [unknown, unknown]>): DynamicModule {
    const providers = parts.map(([provide, useValue]) => ({ provide: provide as InjectionToken, useValue }));
    return {
      module: CustomerApiRoot,
      imports: [{ module: CustomerApiParts, global: true, providers, exports: providers.map((p) => p.provide) }, CustomerApiModule],
      controllers: CONTROLLERS,
      providers: TRANSFORMERS,
    };
  }
}
