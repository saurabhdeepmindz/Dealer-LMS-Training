# SystemDesign

The project system guide (design system) for Dealer-LMS-Training, derived from the client's sample screens (`docs/ideation-inputs/sample-screens`). Open `index.html`.

- `prompt.txt`: the brief this was built from.
- `01` to `04` HTML pages: concept, screen inventory, reference analysis, style guide with component specimens.
- `tokens/`: Tokens Studio JSON sets (same structure as the IPL project) and `tokens.css`.

Not yet done (held by the owner): FRD update, wireframes, high-fidelity mockups. Storybook: see the adoption record below.

## Adoption record (step S37, 26 Dec 2026)

- **Source:** the project's own guide, built from the first tenant's sample screens (not a copy of the skill's default). Token files use the Tokens Studio layout (`tokens/`, with `tokens.css`); the skill's default `brand.json` and `mapping.ts` are not used.
- **Brand:** the first tenant's red, primary `#E31B22` (hover `#C00014`). A later tenant swaps the primary tokens only; token names stay.
- **Wireframes:** use the same palette (`docs/FRD/wireframes-src/theme.css`).
- **Contrast (WCAG AA, 4.5:1 for text):** white on primary 4.72, white on hover 6.46, primary on white 4.72, primary 700 on tint 7.62, body text 18.9, secondary text 6.61. Not for text on white: success 500 (2.75) and warning 500 (4.24); use them as fills or icons, with success 700 (5.47) and warning 700 (7.48) for text.
- **Storybook:** set up on 28 Dec 2026 in `source-code/frontend` (`npm run storybook`, `npm run build-storybook`). It was deferred on 26 Dec because there was no front end, and was not picked up when the front end started. It uses the app's own style file and tokens; the default guide's Tailwind styles and sample components are not used. Stories cover all shared building blocks (`ui`, `layout`, `shared`). Screen stories (`stories/screens/`) cover each mock-up state of the built customer screens HF-CUS-01 to 07 and 20 to 23. The built copy is `storybook-site/` here (refresh it with `npm run publish-storybook`, then redeploy the documents site); it appears on the review site under `system-design/storybook-site/`.
- **Published copy:** `system-design/` on the review site (behind the password).
