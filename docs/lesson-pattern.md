# Lesson pattern

Guide 01, [Frontend system design](../src/pages/frontend-system-design.mdx), is the reference for every guide. All 18 guides use the same layout and shared controls. Each tells its own story through the opening, scroll scenes and game. Do not copy guide 01's scenes or its lamp shop.

The reader is a senior engineer refreshing for an interview. The guide should be visual and fun to study. Pictures carry the explanation; text adds only what a picture cannot show.

## Page order

1. **Hero.** One takeaway sentence and one animated concept visual for the whole guide. Use `Reveal` for the opening thought. Place `Figures` where the numbers first matter, as [guide 15](../src/pages/how-llms-work.mdx) does with pool hours.
2. **Five to seven decisions.** Each decision follows the same rhythm:
   - `SceneHead`: number, topic and a title that states the decision.
   - `Predict`: a realistic question asked before the scene. If the heading gives away the answer, put the prediction first and link the navigation to it, as in [guide 16](../src/pages/building-ai-features.mdx). Each answer has its reason. A wrong answer is a common misconception, and no answer is marked wrong if it can happen.
   - **One scroll scene that answers it.** A sticky stage that changes as the reader scrolls, built with `.track`, `.stage`, `scrollScene` and `beats`, like every decision in guide 01. A game the reader controls can follow it. A game or a static card never replaces the scroll scene.
   - **Notes.** Only what the scene cannot show: a gotcha, a definition, a "Check it" line and links. Short paragraphs or a short list.
   - `Say`: one sentence to say in an interview. It adds a decision or a reason; it does not repeat the scene.
3. **Reference sections** (`RefSection`): a quick review of the main decisions, key terms, a trade-offs table, current tools (`Tools`), what AI has changed, test yourself (`Drill`) and sources.

This order covers the eight parts of the guide template in [plan.md](plan.md).

## Limits

- About 1,100 words of prose between the scenes. Reference sections are extra.
- A scroll scene is at most `--length:320vh`. The page is at most about 35 screens at 1440×900.
- Every decision has a scroll scene. Static cards alone are not enough.
- At least one game where the reader acts: chooses, breaks or sends something. Watching is not enough.
- No separate visual style for a guide. Use the studio tokens and `studio.css`, and keep scene styles inside each scene.
- One idea, one visual. When prose restates a scene, cut the prose.

## Shared parts

Use these from `src/components/lesson/`:

| Component | Use |
|---|---|
| `SceneHead` | Opens a decision: `id`, `n`, `topic`, `title`, `accent` (the words to highlight). |
| `Predict` | The question before a scene: `id`, `question`, `options` of `{ label, why, right? }`. Radio buttons and CSS only. |
| `Reveal` | A sentence whose words light up on scroll: `text`, `marks` (word to colour role), `length`. |
| `Figures` | Scenario numbers that count up: `items` of `{ value, label, kind? }`. |
| `Say` | The interview sentence. |
| `RefSection`, `Tools`, `Drill` | Reference sections, tool lists and self-test drills. Show maturity for each tool. Add an adoption label when the evidence supports it. |

Use the layout `../layouts/Lesson.astro` with a `nav` list in the frontmatter. Scroll scenes use `scrollScene` and `beats` from `src/scripts/scenes.ts` with the `.track`, `.stage` and `.beats` classes in `src/styles/studio.css`. Controls use `.segmented` and `.pill-button` from the same file, and `src/styles/sim.css` and `src/scripts/sim.ts` for simulator parts.

Put the guide's own scenes in `src/components/<guide-folder>/`. Before changing a shared part, find the guides that use it. Check those guides after the change.

## Scene rules

- Without JavaScript or with reduced motion, preserve each step of the explanation. [Guide 14](../src/pages/backend-api-and-cloud-basics.mdx) shows a finished hero and a still with a caption for every beat. Its game gives immediate results with reduced motion and a table without JavaScript. Only hide content under `:root.motion`.
- Keep text in HTML, not in images. Give each scene a caption or a text equivalent.
- Only real controls look clickable. Use `<button>` with `aria-pressed` for toggles.
- Never rely on colour alone: add ✓, ✕ or a word.
- At 390px nothing overflows, and labels stay readable.
- Timings and numbers in a scene match the story. A beat that says "at 300 ms" shows the 300 ms state.

## Mistakes already found

Check every guide for these. Each one shipped once in guide 01 and was caught in review.

- A button-like label that did nothing.
- A prediction that marked a possible outcome as wrong.
- A tool claim stated too broadly (Astro server islands do not stream).
- A transaction presented as enough to stop a race at the default isolation level.
- A reserved word as a SQL column (`left`).
- `Intl` money inside right-to-left text: `US$` displays as "$US".
- A clock formatted from raw seconds (`12:00:76`).
- A CSS `fill` overriding an SVG `fill="url(#pattern)"`.
- A broad selector winning over a specific class (`.copy span` over `.mk`).
- A selector matching more than intended (`[data-mode]` also matched the diagram).
- The same data defined twice, once for the server and once for the browser.
- Prose that repeats a scene, and an interview line that repeats the questions.

Found in guide 02:

- A marker placed with `offset-path: url(#…)` inside a stretched SVG (`preserveAspectRatio="none"`) travelled through empty space. Position it with `getPointAtLength` and the SVG's screen transform.
- A scene that taught another guide's idea (a stale-response race in the learning decision) and a scene that taught the next decision's idea (enforcement in the context decision).
- Scenes drawn as boxes of monospace text next to illustrated scenes.
- A game that showed its answers before the reader acted. If choices are already set, give them a reason in the story. In [guide 17](../src/pages/product-experiments.mdx) the reader starts with the farm’s original plan and can change it before playing.
- Estimated values plotted as if reported (group means read off a figure).
- A scene that grew too tall for 1366×720 and lost its scroll animation without any error.

## Done

- `pnpm check` and `pnpm build` pass.
- The page works at 1440×900 and 390×844, in light and dark themes, with reduced motion and with the keyboard. No console errors and no horizontal overflow.
- Every tool, version and status claim is checked against a primary source, with the date. Anything not verified is marked.
- Check templates, scripts and generated names before removing files or selectors. Keep drawing sources that rebuild images.
- Cross-links from other guides point to anchors that still exist.
