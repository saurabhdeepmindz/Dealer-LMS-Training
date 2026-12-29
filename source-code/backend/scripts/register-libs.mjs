// @fix DEF-PLT-001
// The built files import '@libs/<name>' as the sources do; this points each to the built library. No new dependency.
import { registerHooks } from 'node:module';

const root = new URL('../dist/apps-build/', import.meta.url);

registerHooks({
  resolve(specifier, context, next) {
    const lib = /^@libs\/([a-z-]+)$/.exec(specifier);
    return next(lib ? new URL(`libs/${lib[1]}/src/index.js`, root).href : specifier, context);
  },
});
