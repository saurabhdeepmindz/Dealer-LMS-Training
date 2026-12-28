# S17.5 - screen comparison after the fixes of DEF-CUS-014 to 017 (2026-12-28)

**S31 HF fidelity: 11 screens, 3 passed, 0 accepted, 8 failed.** The same three screens pass (01, 05, 06). The checks of DEF-CUS-001 to 017 and the conditions dark scheme, reload and long content pass.

Changed since the earlier run: screen 21 (idle notice) goes from 38.2 % to 35.3 %. The header is now seen and the ground is that of the mock-up; what is left is the mock-up's sample title behind the notice. Screen 04 goes from 0.6 % to 0.7 %: the new-code line now differs on purpose (DEF-CUS-015, owner's decision).

**Unit tests:** two lint-rule tests ran past 30 seconds twice while the Storybook build folder `storybook-static` was present; with the folder removed, 1292 of 1292 pass. Building Storybook and then running the unit tests can therefore fail.
