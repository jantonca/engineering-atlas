Revise guide {{NN}}, "{{TITLE}}", following the design brief and the shared lesson pattern. You are the builder. Another agent will audit your work in a browser afterwards, so report honestly what you checked and what you did not.

## Goal

The reader is a senior frontend engineer refreshing for an interview. Studying this guide should feel visual and fun. Pictures carry the explanation. Text adds only what a picture cannot show. Keep the scenes that already explain their decisions well unless the brief calls for a change.

## Read first

1. `AGENTS.md` and `docs/lesson-pattern.md`. They are the rules for this work.
2. `docs/plan.md`: the guide template and topic {{NN}}. Keep the topic's scope, its common questions and its links to other guides.
3. The reference: `src/pages/frontend-system-design.mdx`, `src/components/frontend-design/` and `src/components/lesson/`. Run the site and scroll through `/frontend-system-design/` to see how scenes, predictions and the game behave.
4. The current guide: `{{PAGE}}` and every file it imports. Keep its correct content and its sources. Keep its anchors if other guides link to them, or update those links.

## Build

1. Choose five to seven decisions that an interviewer would probe for this topic. Start from the plan's common questions.
2. Give each decision a sticky scroll scene, like every decision in guide 01: the stage stays on screen while the reader scrolls, and the picture changes step by step with `scrollScene` and `beats`. Use `Reveal` for the opening thought and `Figures` where the numbers first matter. Add at least one game where the reader acts; a game follows a scroll scene and never replaces it.
3. The reader should feel they are in the same course as guide 01: the same motion, the same visual style, a different story. Give this guide its own hero and its own pictures. Do not create a separate visual style, and do not reuse guide 01's lamp shop, its scenes or its layout of two side-by-side panels.
4. Draw each scene, do not diagram it. Give every scene one hand-drawn focal object that the eye finds first: a drawing with depth (an oblique view, a darker side face, a highlight edge, paper or material texture), in the style of guide 02's receipt printer, context tape and scaffold bridge. Use display type for object names and code type only for real code or file names. Cut any label the drawing already says. A row of boxes filled with monospace text is a wireframe, not a scene.
5. Check that each scene teaches its own decision. A scene that shows another guide's idea, or the next decision's idea, is the wrong scene even if its captions mention the right one.
6. Write each prediction from a real misconception that a capable engineer might hold. Give every answer its reason. Do not mark an answer wrong if it can happen.
7. Build the hero and the first decision first. Compare them with guide 01 in the browser: if they do not feel like the same course, fix that before you go on. Check them in the browser at both sizes before you build the rest.
8. Use the shared parts in `src/components/lesson/`. Put this guide's scenes in `src/components/{{FOLDER}}/`. Change a shared part only when this guide needs it, keep guide 01 working, and explain the change in your report.
9. Check every tool, version and status claim against a primary source with web search. Write the date checked. Mark anything you could not verify. The current tool list may be out of date.
10. Before removing a file, selector or export, search imports, templates, scripts and generated names. Check which drawings and stills each scene needs at every size.
11. Keep the study index and the guide's entry in it working.

## Check

- Run `pnpm check`, the relevant tests and `pnpm build`. Check the built links and search results.
- Start the dev server with `pnpm exec astro dev --port {{PORT}} --host 127.0.0.1`, and stop it when you finish.
- Open `/{{SLUG}}/` at 1440×900 and 390×844, in light and dark themes. Scroll every scene, answer every prediction and play every game. Repeat with reduced motion. Use the keyboard on every control.
- Check for console errors and horizontal overflow.
- Check that every scene still plays as a sticky scene at 1366×720. A scene that grows too tall silently falls back to a static layout.
- Measure every object that travels along a path against that path at several scroll positions, at both sizes. One screenshot does not prove that it follows the path.
- Go through the "Mistakes already found" list in `docs/lesson-pattern.md`.

## Limits

- Work only on this guide, plus the shared parts it needs and links from other guides to its anchors.
- No new dependency without a concrete need. Explain any you add.
- Leave your changes uncommitted. The script commits each round. Do not push, open a pull request, merge or deploy.

## Report

End with a short report in plain English:

1. Each decision: what its scene shows and what the reader does.
2. Words of prose between the scenes, and the page height in screens at 1440×900.
3. Checks you ran and their results. Checks you could not run.
4. Facts you could not verify, and anything you are unsure about.
5. Files removed, and any shared part you changed.
