# Lesson workflow

How the remaining guides move to the design of guide 01, one guide at a time and in study order. Codex does the heavy work: building, reviewing and fixing. Claude Code starts the run and does a short final check, so a second model looks at the result before you do.

| Role | Who | Does |
|---|---|---|
| Builder | Codex, `gpt-6.2-astra` at `xhigh` | Builds the guide in its own worktree, then fixes the review findings in the same session. |
| Reviewer | Codex, a fresh session each round | Reviews with `atlas-review` and its own browser. Reports findings and saves screenshots. Does not edit. |
| Final check | Claude Code | Prepares the prompts, runs the loop, and checks the result briefly before it reaches you. |
| Owner | You | Accepts the page and approves merges. |

The rules for the page are in [lesson-pattern.md](lesson-pattern.md). The prompts are in [prompts/](prompts/). [scripts/codex-lesson.sh](../scripts/codex-lesson.sh) runs the Codex steps with the right settings.

The base branch holds the accepted guide 01: `atlas/lesson-01-redesign` until PR #4 merges, then `complete-study-guides`.

## 1. Set up

```sh
git worktree add /private/tmp/atlas-guide-NN -b atlas/guide-NN-studio <base>
(cd /private/tmp/atlas-guide-NN && pnpm install --frozen-lockfile)
mkdir -p /private/tmp/atlas-guide-NN-run
```

Fill the placeholders in [build-lesson.md](prompts/build-lesson.md) and [review-lesson.md](prompts/review-lesson.md), and save them as `prompt.md` and `review-prompt.md` in the run folder. The fix prompt is filled by the script.

## 2. Run the Codex loop

```sh
scripts/codex-lesson.sh loop NN
```

The loop builds the guide, then reviews and fixes it until the review says **Ready**, with three fix rounds at most. It commits each build and fix round, because Git is read-only inside the Codex sandbox. It stops any dev server Codex leaves running, and it stops with an error if the reviewer changed files. The steps also run one at a time: `build`, `review` and `fix`. If a run is interrupted, for example when the laptop sleeps, `resume` continues the build in the same Codex session.

The worktree lives in `/private/tmp`, which macOS empties on restart. Commit unfinished work before a long break.

Settings, all in the script:

- `sandbox_mode=workspace-write` with network access, so the dev server can open its port.
- `approval_policy=never`, because `codex exec` cannot show approval requests. Only the Chrome tools are approved without asking, and they use a temporary profile with no logins.
- `model_reasoning_effort=xhigh`. The project's `.codex/config.toml` sets `high`, so the script overrides it.

## 3. Final check

Claude Code reads `review.md` and the build and fix reports, and looks at the screenshots in `shots/`. Then it checks what a second model adds most:

- the fairness of each prediction
- the most important factual claims
- whether the guide is visual and fun, with its own main picture

Findings go back through `scripts/codex-lesson.sh fix NN` and `review NN`.

## 4. Accept

Open the page and study one decision as a learner would. If it is good, push the branch and open a PR into the base branch. Then remove the worktree.
