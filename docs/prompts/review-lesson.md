Review guide {{NN}}, "{{TITLE}}". Another Codex session revised it. Check the changes against the brief and the shared lesson pattern. You are the reviewer: do not edit, create or delete files in the repository. Save screenshots only in `{{SHOTS}}`.

Use the `atlas-review` skill, with `docs/lesson-pattern.md` as the standard. The changes are `git diff {{BASE}}...HEAD`. The reference is guide 01 at `/frontend-system-design/`.

## Check

1. **Teaching.** Each scene should explain its decision without the prose. Trace every diagram and beat against the text and the numbers. Each prediction asks a real interview question, gives a reason for every answer, and marks nothing wrong that can happen. The page covers the eight template parts and the scope of topic {{NN}} in `docs/plan.md`.
2. **Facts.** Check every tool, version and status claim against a primary source with web search. For each problem, quote the sentence and give the source.
3. **Browser.** Start the dev server with `pnpm exec astro dev --port {{PORT}} --host 127.0.0.1`. Open `/{{SLUG}}/` at 1440×900 and 390×844, in light and dark themes. Scroll every scene, answer every prediction and play every game. Repeat with reduced motion. Use the keyboard on every control. Check for console errors and horizontal overflow. Stop the server when you finish.
4. **Limits.** Measure the words of prose between the scenes and the page height in screens at 1440×900.
5. **Known mistakes.** Go through "Mistakes already found" in `docs/lesson-pattern.md`.
6. **Design.** Does it feel like the same course as guide 01? Every decision needs a sticky scroll scene with beats, in the studio style; a static card in its place is a **Must fix**. Is it fun to study? Does it have its own hero and pictures, not copies of guide 01's?

Save JPEG screenshots at 1440×900 in the dark theme: the hero as `{{SHOTS}}/01-hero.jpg`, then each scene at its most telling moment as `02-<topic>.jpg`, `03-<topic>.jpg` and so on. Add a phone screenshot only where something breaks.

## Report

Put **Ready**, **Needs changes** or **Not fully verified** alone on the first line. Then list findings, most important first:

**Must fix** or **Improve** | file:line or page element | evidence and effect on the learner | smallest useful fix

Then give the measured limits, the checks you ran and the checks you could not run. Use plain English and keep it short. Do not invent findings to fill the list.
