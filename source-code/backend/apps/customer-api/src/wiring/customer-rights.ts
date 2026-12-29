/**
 * @file    customer-rights.ts
 * @module  CustomerApi
 * @fix     DEF-PLT-001
 *
 * In plain words: what a signed-in customer may do on the customer API: every permission its routes name, and no other.
 * Until the staff and access epic keeps rights in a table, the local run grants this list to customers of the local tenant.
 */
import { ASSESSMENT_TAKE_PERMISSION } from '../controllers/assessment/assessment.controller.js';
import { ASSISTANT_USE_PERMISSION } from '../controllers/assistant/assistant-window.controller.js';
import { CERTIFICATE_READ_PERMISSION, CERTIFICATE_SHARE_PERMISSION } from '../controllers/certificate/certificate.controller.js';
import { CONSENT_WITHDRAW_PERMISSION } from '../controllers/identity/consent.controller.js';
import { PROFILE_LANGUAGE_PERMISSION } from '../controllers/identity/profile.controller.js';
import { SESSION_END_PERMISSION } from '../controllers/identity/session-end.controller.js';
import { SESSION_READ_PERMISSION } from '../controllers/identity/session.controller.js';
import { LESSON_READ_PERMISSION } from '../controllers/programme/lesson.controller.js';
import { PROGRAMME_READ_PERMISSION } from '../controllers/programme/programme.controller.js';
import { PROGRESS_SAVE_PERMISSION } from '../controllers/programme/progress-save.controller.js';
import { PROGRESS_READ_PERMISSION } from '../controllers/programme/progress.controller.js';
import { STAGE_COMPLETION_READ_PERMISSION } from '../controllers/programme/stage-completion.controller.js';
import { VEHICLE_MODEL_READ_PERMISSION } from '../controllers/programme/vehicle-model.controller.js';

export const CUSTOMER_PERMISSIONS: readonly string[] = Object.freeze([
  ASSESSMENT_TAKE_PERMISSION, ASSISTANT_USE_PERMISSION, CERTIFICATE_READ_PERMISSION, CERTIFICATE_SHARE_PERMISSION, CONSENT_WITHDRAW_PERMISSION,
  PROFILE_LANGUAGE_PERMISSION, SESSION_END_PERMISSION, SESSION_READ_PERMISSION, LESSON_READ_PERMISSION, PROGRAMME_READ_PERMISSION,
  PROGRESS_SAVE_PERMISSION, PROGRESS_READ_PERMISSION, STAGE_COMPLETION_READ_PERMISSION, VEHICLE_MODEL_READ_PERMISSION,
]);
