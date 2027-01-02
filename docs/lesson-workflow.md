# Lesson workflow

All 18 guides use the design of guide 01. Use this process for a substantial revision. Claude Code directs the art and judges each phase. Codex builds, reviews and fixes. You accept the result.

| Role | Who | Does |
|---|---|---|
| Art director | Claude Code | Writes the design brief, checks each phase in a browser, writes notes for the next phase and does the final check. |
| Builder | Codex, `gpt-6.3-astra` at `xhigh` | Draws, animates and builds the guide in its own worktree, one phase at a time, in one session. Fixes the review findings in the same session. |
| Reviewer | Codex, a fresh session each round | Reviews with `atlas-review` and its own browser. Reports findings. Does not edit. |
| Owner | You | Accepts the page and approves pushes and merges. |

The rules for the page are in [lesson-pattern.md](lesson-pattern.md). The prompts are in [prompts/](prompts/). [scripts/codex-lesson.sh](../scripts/codex-lesson.sh) runs every Codex step with the right settings.

## 1. Set up

Start a worktree from `origin/main` for the guide you are revising.

```sh
git fetch origin
git worktree add /private/tmp/atlas-guide-NN -b atlas/guide-NN-studio origin/main
(cd /private/tmp/atlas-guide-NN && git branch --unset-upstream && pnpm install --frozen-lockfile)
mkdir -p /private/tmp/atlas-guide-NN-run
```

Branching from `origin/main` makes it the upstream. Unset it, so that a plain `git push` cannot reach `main`.

Read `AGENTS.md`, [lesson-pattern.md](lesson-pattern.md), the topic and the guide template in [plan.md](plan.md), guide 01 and the current guide page.

## 2. Write the design brief

Write `design-brief.md` in the run folder, with the sections in [prompts/design-brief.md](prompts/design-brief.md). The brief fixes the world, the case and its numbers, the hero, each decision's prediction and beats, the game, the art direction and the mobile compositions. It leaves the drawing and the motion to Codex.

**Fact-check the brief before you send it.** Codex has found teaching errors in every brief so far. Guide 08: a generic `div` given an accessible name, a promised next Tab stop, and an alert that always interrupts speech. Guide 09: a nonce renewed nightly instead of for each response, a refresh token drawn opening a door, and a field count that mixed guest data with diagnostics. Check each claim about what a feature prevents, guarantees or requires against a primary source, or mark it as uncertain.

The errors keep coming, one or two per review round. Guide 10: orders called plants, a cost claim that was false at two changes, a migration said to validate single files when it validated groups, the MADR name and an old Mermaid version. Guide 11: a rotary knob in the pilot check of a website, an `!important` rule drawn as if it changed only one state when it matched every track, removing a callback said to save Off when the old handler simply never runs, "zero calls for 14 days" as the only test before removal (a caller that passes both callbacks never calls the old one but still fails to build), a patch release where the SemVer FAQ recommends a minor, and a promise that Enter activates a switch (Enter is optional). In guide 12, a lit street alone could not prove that the new rule ran. The old rule also gives light. Only the new one fades in. For every test the guide recommends, check that its result differs when the feature is broken or off. Check every number with arithmetic, and every tool name and version against its own page.

- **Give every beat an action.** Have people walk and objects move. Hide the caption and check that the action explains the change.
- **Stay close for the key action.** Give it the most time. As the view widens, keep the detailed drawing until it looks small.
- **Keep the scale fixed when length carries meaning.** In guide 17 the rope must visibly shorten before the camera moves closer.
- **Return to the opening view** when the ending answers the first question. The reader can see what changed.
- **Check who is still on stage.** Let people leave before the next group brings in a prop they would walk through.
- **Break crowds into uneven groups.** Leave gaps and vary where people look. Equal spacing makes them look like soldiers.
- **Let the reader advance the game.** Wait for Next after each result. The last picture should show the effects of this reader’s choices.
- **Test the numbers across scenes.** Calculate shared totals in one module. In guide 15, the brief allowed more reasoning tokens than the cabin could hold.
- **Name model families and link the catalogue.** Date any examples. Individual models can change within weeks.
- **Write story continuity into the brief.** Check each object’s state between scenes and put events in time order. In guide 14 the couple can look up their flight photos only after the flight.
- **Draw the thing itself.** In guide 12 the software switches on the street lamps the reader sees. Light means the software works. If the reader must translate the story into the lesson, choose another story.
- **Keep one meaning for each colour.** In guide 12 gold belongs only to a working street lamp, even in the game. Check buttons, labels and reflections too.
- **Give each distinctive pattern or costume one owner.** Check every scene and the game. In guide 14 the green hat belongs to the woman who taps Pay.
- **Hide what the reader cannot know yet.** In guide 13, a broken page and a lost report give the same counts. Compare the pictures before the test, including shadows and counters, to make sure neither gives away the answer.
- **Check the first and last picture of each state.** The first rollout scene opened on a dark city. A successful release looked like another failure. Start in daylight so the reader can see what changes at dusk.
- **Do not set tight word limits.** A limit of 170 words for each decision made the text read like telegrams and hid the cause of the fault. About 230 words worked. Tell Codex to cut repetition, never the sentence that explains the mechanism.
- **Check the world's names.** Search the names of fictional brands and products: guide 11's first car brand belonged to a real maker, and its replacement was close to a hotel in guide 09.

Then fill [build-lesson.md](prompts/build-lesson.md) and [review-lesson.md](prompts/review-lesson.md) and save them as `prompt.md` and `review-prompt.md` in the run folder. Put a phase header above the build prompt: it names the brief, says that the work comes in phases, and asks for the hero as the first scene. Add "check against the design brief" to the review prompt. The script fills the fix prompt.

## 3. Build in phases

**Show the owner one still picture before building anything.** Once the owner accepts it, build one scene and show it in the browser. Get that scene right before building the rest. The first picture came too late twice on guide 12. The owner rejected two complete versions, one in 3D and one drawn with lines.

Run every step in the background with this environment. `CODEX_BIN` points to a Codex CLI new enough for the model; the one on `PATH` may be too old.

```sh
cd /private/tmp/atlas-guide-NN && CODEX_BIN=<path to codex> CODEX_MODEL=gpt-6.3-astra CODEX_EFFORT=xhigh \
  scripts/codex-lesson.sh <step> NN ...
```

| Phase | Step | Scope |
|---|---|---|
| 1 | `build NN` | Build the hero from the approved still and show it to the owner |
| 2 | `direct NN /abs/path/notes-phase2.md "<commit message>"` | Once the hero works, apply the notes and build decisions 1 to 3 |
| 3 | `direct NN /abs/path/notes-phase3.md "<commit message>"` | Apply the notes and build the remaining decisions and the game |
| 4 | `direct NN /abs/path/notes-phase4.md "<commit message>"` | Finish the study sections. Keep the current page until the owner accepts the revision. |
| 5 | `direct NN /abs/path/notes-phase5.md "<commit message>"` | Replace the old guide and check incoming links, the index and search. |

`direct` resumes the builder's session with your notes and commits the result. The script changes into the worktree, so give the notes file as an absolute path. If a run is interrupted, for example when the laptop sleeps, `resume` continues the build in the same session. Use `xhigh` from the start: at `high`, Codex skipped parts of the brief.

The script commits the builder’s changes after each step. It stops any dev server on port 4360, and the `review` step fails if the reviewer changed files. Its settings:

- `sandbox_mode=workspace-write` with network access, so the dev server can open its port.
- `approval_policy=never`, because `codex exec` cannot show approval requests. Only the Chrome tools are approved without asking, and they use a temporary profile with no logins.
- `model_reasoning_effort` from `CODEX_EFFORT`. The project's `.codex/config.toml` sets `high`, so the script overrides it.

## 4. Judge each phase yourself

**Look at the picture first.** Would a stranger understand what happened and want to keep looking? If the answer is unclear, change the picture. Then check tests, contrast and frame times. Both rejected versions of guide 12 passed those checks.

Do not trust the report. Open the page in Chrome DevTools and check it against the brief, beat by beat.

- Desktop at 1512×749 in the dark theme. Phone with `emulate` at 390×844 with mobile and touch, in the light theme. Also reduced motion, and 320×225 for 400 % zoom.
- Set `document.documentElement.style.scrollBehavior = 'auto'`. Define a helper that scrolls a scene to progress `p`: the track's top minus the stage's sticky top, plus (track height − stage height) × `p`. Wait 1.5 s before each screenshot. Each emulation change reloads the page and removes the helper. Check the scene attribute Codex used (`data-museum-scene` in guide 08, `data-hotel-scene` in guide 09).
- Sample each beat at its start, middle and end. The beat's key picture must appear early in its caption and be complete before 90 % of its window.
- Play the game with `press_key` (Tab, Shift+Tab, Space, Enter, Escape). Check `document.activeElement` after each step.
- Check that the caption carries what the picture shows: with reduced motion or a screen reader, a fact drawn only on an object is lost. The caption's heading must match its text.
- Check that counters and states come from one source. Guide 11's trolley read 6 while 12 bays showed success. Hold each exact number long enough to read, and make the final value match the caption by the end of the beat.
- Check what each mark means. Guide 11 showed a green ✓ on a product whose build passed but whose lock was broken.
- Look for control-like shapes that do nothing, such as a pill-shaped status label. Give the phone its own budget of objects for each beat.
- Check the position of the right answer in each prediction. In guide 11 it was always the third.
- Try to break the game: run the steps out of order and skip checks. Guide 11's game first allowed a win without testing the new callback. Keep the game rules in a pure module with a small `node --test` file (see `week.test.ts` in guide 10 and `night.test.ts` in guide 11); no package script runs it.
- Check that the page does not give the answer before it asks the question. Guide 12 showed "8 minutes" just above the prediction.
- Open the game through its own link in the navigation. All its controls must fit below the sticky nav, and the highlighted button must be the next useful action.
- Tab through the page once. A control that appears only in the last beat needs a link that takes the keyboard there.
- Turn reduced motion on and off while the page is open, not only before it loads.
- On the phone, press each game control and check that its result is on screen at the same time.
- Look for: a picture that runs behind its caption, a mechanism told in the caption but not shown, labels in bars under the stage instead of on objects, labels that overlap, a focal object that is too small, empty halves in phone compositions, stages of different sizes, and text below the contrast or size minimum.
- Share one WebGL renderer across scenes. Test each step’s still picture with WebGL unavailable and after context loss.
- Upload large textures in parts before they appear. Trace the handoff to check for a pause during the previous scene.
- Check a suspicious edge line at pixel ratios 2 and 3 before changing the drawing. A screenshot at 1.5 can repeat a column of pixels.
- If a background image ends inside the scene, soften its edge and check it at several window widths.
- Screenshots cannot show the motion between sections. Ask Codex for frame samples of each hand-off (snap, size jump, double animation, longest frame), and say that you did not judge it by eye.

Write the notes for the next phase in the style of the earlier runs: what works, then numbered fixes with what you saw and the change you want, then the next phase's scope, then the checks.

## 5. What we have learned about Codex

- Its SVG and motion work is excellent when the brief gives objects, compositions, beats and numbers and leaves the drawing to it.
- It marks items as done that the page does not show. In every note, ask it to look at both sizes, quote what it sees, and report one line per note: done, partly done (with what is missing) or not done.
- Its reviews are sharp, including on the brief itself. Act on them, and add the brief's mistakes to section 2.
- Prose grows phase by phase. Count the words after phase 2 and give a budget for each decision.
- Sandbox limits: the reviewer cannot save screenshots, and Codex often cannot stop the servers it starts. In guides 10 and 11, reviewers left a copy of the repository (`/private/tmp/atlas11-check.*`, up to 659 MB) and a production preview on 4361 in most rounds.
- Clean up after every step. List new folders with `find /private/tmp -maxdepth 1 -newer <a file from the previous step> -type d`. Check when each one was created (`stat -f %SB`) and which folder each server runs from (`lsof -p <pid> -a -d cwd`). Stop a server by its pid, and remove a copy only when this step created it. Leave folders from earlier sessions alone, even when their dates changed.
- Its frame timings differ between sessions: two sessions reported 9 ms and 17.5 ms for the same guide 10 page. Measure the timing yourself.

Keep words in HTML or SVG so they stay sharp and selectable. Measure the first visit with an empty cache, starting at navigation. If the guide claims a speed improvement, compare the same action before and after the change.

## 6. Review and fix

```sh
scripts/codex-lesson.sh review NN
scripts/codex-lesson.sh fix NN <round>
```

Run up to three rounds. Each review overwrites `review.md`, so copy it first. When a finding needs a design decision, or comes from the brief, append an "Art director note" to `review.md` before the fix round. The `loop` step runs build, review and fix without art direction; use it only for small changes.

## 7. Final check

After the last fix round, check the result yourself on the production build (`pnpm build`, then `pnpm exec astro preview`):

- `pnpm check`, `pnpm build` and `git diff --check`
- the anchors that other guides link to, and no references to removed files
- the guide's question and icon on the home page (`src/pages/index.astro`, `GuideDoodle.astro`), which can still tell the old story
- frame timing with 4× CPU throttling for each scene and each hand-off between scenes, measured by you
- the fixes from the last round, at both sizes
- the fairness of each prediction and the most important factual claims

Stop the servers you started. The worktree lives in `/private/tmp`, which macOS empties on restart, so commit unfinished work before a long break.

## 8. Accept

Open the page and study one decision as a learner would. If it is good, ask the owner before you push the branch or open a PR into `main`. Remove the worktree after the merge.
