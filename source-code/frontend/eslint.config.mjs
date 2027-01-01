/**
 * @file    eslint.config.mjs
 * @module  Frontend
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/frontend/eslint.config.mjs
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-003-FE-02
 * @story   US-PLT01-003
 * @contract none
 * @hf      none (shell file, no screen)
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * NoRawHtmlRule: configure. Browser protections: text as text, the header set, allowed origins, changed files. In plain words: raw markup is refused by the lint settings, so text is shown through OutputEncoder.
 */

import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

/**
 * NoRawHtmlRule: configure. Browser protections: text as text, the header set, allowed origins, changed files.
 * In plain words: the ways of putting raw markup on a page are errors; show text through OutputEncoder.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-003 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-003-FE-02
 * @story    US-PLT01-003
 * @subtask  ST-PLT01-003-FE-02
 * @contract none
 * @ac       AC-US-PLT01-003-01
 * @owasp A03 AC-SEC-PLT-15
 * @dependencies none (framework only)
 */
const RAW_HTML_MESSAGE = "Raw markup is not allowed. Show text through OutputEncoder (src/components/shared/OutputEncoder).";
const noRawHtml = {
  rules: {
    "no-restricted-syntax": [
      "error",
      { selector: "JSXAttribute[name.name='dangerouslySetInnerHTML']", message: RAW_HTML_MESSAGE },
      // DEF-CUS-018: the content security policy refuses a style attribute written by the server.
      { selector: "JSXOpeningElement[name.name=/^[a-z]/] > JSXAttribute[name.name='style']", message: "No inline style: the security policy refuses it. Use a rule in src/styles (data-s), or paint() from src/lib/paint.ts for a value known only at run time." },
      { selector: "AssignmentExpression[left.property.name=/^(innerHTML|outerHTML)$/]", message: RAW_HTML_MESSAGE },
      { selector: "CallExpression[callee.property.name='insertAdjacentHTML']", message: RAW_HTML_MESSAGE },
      { selector: "CallExpression[callee.object.name='document'][callee.property.name=/^(write|writeln)$/]", message: RAW_HTML_MESSAGE },
    ],
  },
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  noRawHtml,
  // @fix DEF-CUS-034: the build scripts in CommonJS are run by node as they are, not bundled
  { files: ["scripts/**/*.cjs"], rules: { "@typescript-eslint/no-require-imports": "off" } },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "storybook-static/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
