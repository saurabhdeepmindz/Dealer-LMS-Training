# SystemDesign

The project system guide (design system) for Dealer-LMS-Training, derived from the client's sample screens (`docs/ideation-inputs/sample-screens`). Open `index.html`.

- `prompt.txt`: the brief this was built from.
- `01` to `04` HTML pages: concept, screen inventory, reference analysis, style guide with component specimens.
- `tokens/`: Tokens Studio JSON sets (same structure as the IPL project) and `tokens.css`.

Not yet done (held by the owner): FRD update, wireframes, high-fidelity mockups. Storybook is deferred until the Next.js front end exists (skill `create-system-design`, step 4).

## Adoption record (step S37, 26 Dec 2026)

- **Source:** the project's own guide, built from the first tenant's sample screens (not a copy of the skill's default). Token files use the Tokens Studio layout (`tokens/`, with `tokens.css`); the skill's default `brand.json` and `mapping.ts` are not used.
- **Brand:** the first tenant's red, primary `#E31B22` (hover `#C00014`). A later tenant swaps the primary tokens only; token names stay.
- **Wireframes:** use the same palette (`docs/FRD/wireframes-src/theme.css`).
- **Contrast (WCAG AA, 4.5:1 for text):** white on primary 4.72, white on hover 6.46, primary on white 4.72, primary 700 on tint 7.62, body text 18.9, secondary text 6.61. Not for text on white: success 500 (2.75) and warning 500 (4.24); use them as fills or icons, with success 700 (5.47) and warning 700 (7.48) for text.
- **Storybook:** deferred, there is no front end yet. Build it when the front end starts (step S14), from `storybook/` of the default guide mapped to these tokens.
- **Published copy:** `system-design/` on the review site (behind the password).
