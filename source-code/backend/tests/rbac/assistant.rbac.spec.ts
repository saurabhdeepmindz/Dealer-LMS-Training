/**
 * @file    assistant.rbac.spec.ts
 * @module  Assistant
 * @story   US-CUS04-001
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the assistant routes of this sprint are on the permission matrix with the permission they really carry: the customer role passes, every other role is refused, and none is on the public-route list.
 */
import 'reflect-metadata';
import { describe, expect, it } from 'vitest';
import { InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RequirePermission } from '@libs/security';
import { SuggestedQuestionController } from '../../apps/customer-api/src/controllers/assistant/suggested-question.controller.js';
import { AssistantMessagesController } from '../../apps/customer-api/src/controllers/assistant/assistant-messages.controller.js';
import { AssistantWindowController } from '../../apps/customer-api/src/controllers/assistant/assistant-window.controller.js';
import { AskSpeechController } from '../../apps/customer-api/src/controllers/assistant/ask-speech.controller.js';
import { AskTextController } from '../../apps/customer-api/src/controllers/assistant/ask-text.controller.js';
import { PublicRoutes } from '../../config/public-routes.js';
import { AssistantRbacEntries } from './assistant.rbac.js';
import { RbacMatrix } from './rbac-matrix.js';

const entries = new AssistantRbacEntries();

describe('AssistantRbacEntries', () => {
  it('lists API-AST-01, 02, 06, 03 and 04 with the permission each route carries', () => {
    const win = AssistantWindowController.prototype as unknown as Record<string, object>;
    const list = SuggestedQuestionController.prototype as unknown as Record<string, object>;
    const messages = AssistantMessagesController.prototype as unknown as Record<string, object>;
    expect(entries.register().actions.map((a) => a.permission)).toEqual([RequirePermission.forRoute(win.open!, AssistantWindowController), RequirePermission.forRoute(list.list!, SuggestedQuestionController), RequirePermission.forRoute(messages.list!, AssistantMessagesController), RequirePermission.forRoute((AskTextController.prototype as unknown as Record<string, object>).ask!, AskTextController), RequirePermission.forRoute((AskSpeechController.prototype as unknown as Record<string, object>).ask!, AskSpeechController)]);
  });

  it('lets the customer role pass and refuses every other role', async () => {
    const { actions, roles } = entries.register();
    const reader = new InMemoryRolePermissionReader();
    const resolver = new PermissionResolver(reader);
    const visited = await new RbacMatrix().forEachRestrictedAction(actions, roles, async (action, role, expected) => {
      reader.seed('t-1', role.name, role.permissions);
      const got = resolver.has(await resolver.resolve({ tenantId: 't-1', userId: role.name, unitId: 'u' }), action.permission) ? 'allow' : 'refuse';
      expect(got).toBe(role.name === 'customer' ? 'allow' : 'refuse');
      expect(got).toBe(expected);
    });
    expect(visited).toBe(actions.length * roles.length);
  });

  it('is not on the public-route list', () => {
    expect(new PublicRouteList(PublicRoutes).isPublic('POST', '/api/customer/v1/assistant/window')).toBe(false);
    expect(new PublicRouteList(PublicRoutes).isPublic('GET', '/api/customer/v1/assistant/questions')).toBe(false);
    expect(new PublicRouteList(PublicRoutes).isPublic('GET', '/api/customer/v1/assistant/messages')).toBe(false);
    expect(new PublicRouteList(PublicRoutes).isPublic('POST', '/api/customer/v1/assistant/ask/text')).toBe(false);
    expect(new PublicRouteList(PublicRoutes).isPublic('POST', '/api/customer/v1/assistant/ask/speech')).toBe(false);
  });
});
