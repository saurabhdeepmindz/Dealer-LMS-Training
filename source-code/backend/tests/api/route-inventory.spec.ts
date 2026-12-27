/**
 * @file    route-inventory.spec.ts
 * @module  Tests
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/tests/api/route-inventory.spec.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-001-BE-16
 * @story   US-PLT01-001
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * RouteInventory: collect, assertGuardedOrPublic. Guarded request: who may do what, and one tenant never sees another. In plain words: Runs for every app in the build; an epic does nothing except keep its routes on the rules.
 */

import 'reflect-metadata';
import { readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { RequestMethod } from '@nestjs/common';
import { describe, expect, it } from 'vitest';
import { PublicRouteList, RequirePermission } from '@libs/security';
import { PublicRoutes } from '../../config/public-routes.js';

/** One route found on a controller. */
export interface FoundRoute {
  readonly method: string;
  readonly path: string;
  readonly handler: string;
  readonly controller: string;
  readonly permission?: string;
}

const joinPath = (...parts: string[]): string => {
  const clean = parts.map((p) => p.replace(/^\/+|\/+$/g, '')).filter((p) => p !== '');
  return '/' + clean.join('/');
};
const pathsOf = (value: unknown): string[] => (Array.isArray(value) ? value.map(String) : [typeof value === 'string' ? value : '']);

/**
 * RouteInventory: collect, assertGuardedOrPublic. Guarded request: who may do what, and one tenant never sees another.
 * In plain words: Runs for every app in the build; an epic does nothing except keep its routes on the rules.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-001 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-001-BE-16
 * @story    US-PLT01-001
 * @subtask  ST-PLT01-001-BE-16
 * @contract none
 * @ac       AC-US-PLT01-001-01
 * @dependencies none (framework only)
 */
export class RouteInventory {
  /** Lists every route of the given controllers (method, full path, the permission it declares). */
  collect(controllers: readonly (new (...args: never[]) => unknown)[]): FoundRoute[] {
    const found: FoundRoute[] = [];
    for (const controller of controllers) {
      const bases = pathsOf(Reflect.getMetadata('path', controller));
      for (const name of Object.getOwnPropertyNames(controller.prototype)) {
        const handler = (controller.prototype as Record<string, unknown>)[name];
        if (typeof handler !== 'function' || name === 'constructor') continue;
        const method = Reflect.getMetadata('method', handler) as number | undefined;
        if (method === undefined) continue;
        for (const base of bases) {
          for (const own of pathsOf(Reflect.getMetadata('path', handler))) {
            found.push({
              method: String(RequestMethod[method]),
              path: joinPath(base, own),
              handler: name,
              controller: controller.name,
              permission: RequirePermission.forRoute(handler, controller),
            });
          }
        }
      }
    }
    return found;
  }

  /** Throws with the list of routes that declare no permission and are not on the written public list. */
  assertGuardedOrPublic(routes: readonly FoundRoute[], publicList: PublicRouteList): void {
    const open = routes.filter((r) => !r.permission && !publicList.isPublic(r.method, r.path));
    if (open.length > 0) {
      throw new Error(`Routes with no @RequirePermission and not on the public list: ${open.map((r) => `${r.method} ${r.path} (${r.controller}.${r.handler})`).join('; ')}`);
    }
  }
}

const controllerFiles = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => {
    const full = join(dir, n);
    if (n === 'node_modules') return [];
    return statSync(full).isDirectory() ? controllerFiles(full) : n.endsWith('.controller.ts') ? [full] : [];
  });

const loadControllers = async (): Promise<(new (...args: never[]) => unknown)[]> => {
  const apps = resolve(import.meta.dirname, '..', '..', 'apps');
  const out: (new (...args: never[]) => unknown)[] = [];
  for (const file of controllerFiles(apps)) {
    const mod = (await import(pathToFileURL(file).href)) as Record<string, unknown>;
    for (const value of Object.values(mod)) if (typeof value === 'function' && Reflect.hasMetadata('path', value)) out.push(value as never);
  }
  return out;
};

describe('RouteInventory (TC-PLT01-001-S01)', async () => {
  const { Controller, Get, Post } = await import('@nestjs/common');
  const inventory = new RouteInventory();

  @Controller('courses')
  class Guarded {
    @RequirePermission('course.read') @Get(':id') one() {}
    @RequirePermission('course.write') @Post() make() {}
  }
  @Controller('health')
  class Health {
    @Get() ok() {}
  }
  @Controller('oops')
  class Forgotten {
    @Get() leak() {}
  }

  it('collects method, full path and declared permission of each route', () => {
    const routes = inventory.collect([Guarded, Health]);
    expect(routes).toContainEqual({ method: 'GET', path: '/courses/:id', handler: 'one', controller: 'Guarded', permission: 'course.read' });
    expect(routes).toContainEqual({ method: 'POST', path: '/courses', handler: 'make', controller: 'Guarded', permission: 'course.write' });
    expect(routes.find((r) => r.path === '/health')?.permission).toBeUndefined();
  });

  it('passes when every route declares a permission or is on the written public list', () => {
    const list = new PublicRouteList([{ method: 'GET', path: '/health' }]);
    expect(() => inventory.assertGuardedOrPublic(inventory.collect([Guarded, Health]), list)).not.toThrow();
  });

  it('fails and names the route that declares no permission and is not public (closed by default)', () => {
    const list = new PublicRouteList([{ method: 'GET', path: '/health' }]);
    expect(() => inventory.assertGuardedOrPublic(inventory.collect([Guarded, Forgotten]), list)).toThrow(/GET \/oops \(Forgotten\.leak\)/);
  });

  it('runs for every controller of every app in the build: each route is guarded or on the public list', async () => {
    const routes = inventory.collect(await loadControllers());
    expect(() => inventory.assertGuardedOrPublic(routes, new PublicRouteList(PublicRoutes))).not.toThrow();
  });
});
