# Lesson workflow

How the remaining guides move to the design of guide 01. One guide at a time, in study order.

| Role | Who | Does |
|---|---|---|
| Builder | Codex, `gpt-6.2-astra` at `xhigh` | Writes the guide on its own branch and worktree. Commits, never pushes. |
| Auditor | Claude Code | Reviews with `atlas-review` and a real browser. Reports findings; does not edit the branch. |
| Owner | You | Accepts the page and approves merges. |

The rules for the page are in [lesson-pattern.md](lesson-pattern.md). The prompts are in [prompts/](prompts/).

The base branch is the one that holds the accepted guide 01: `atlas/lesson-01-redesign` until PR #4 merges, then `complete-study-guides`.

## 1. Set up

```sh
git worktree add /private/tmp/atlas-guide-NN -b atlas/guide-NN-studio <base>
cd /private/tmp/atlas-guide-NN && pnpm install --frozen-lockfile
```

Fill the placeholders in [prompts/build-lesson.md](prompts/build-lesson.md) (`{{NN}}`, `{{TITLE}}`, `{{PAGE}}`, `{{SLUG}}`, `{{FOLDER}}`, `{{PORT}}`) and save the result as `prompt.md` outside the repo.

## 2. Build

Run from the main checkout:

```sh
codex exec -C /private/tmp/atlas-guide-NN \
  -s workspace-write --add-dir "$(git rev-parse --path-format=absolute --git-common-dir)" \
  -c sandbox_workspace_write.network_access=true \
  -c approval_policy=never \
  -c model_reasoning_effort=xhigh \
  -c 'mcp_servers.chrome-devtools.args=["-y","chrome-devtools-mcp@latest","--isolated"]' \
  -o build-report.md "$(cat prompt.md)" < /dev/null > build.log 2>&1
```

- `--add-dir` makes the shared Git folder writable, so Codex can commit in the worktree.
- Network access lets the dev server open its port and lets the browser reach it.
- `--isolated` gives Codex its own Chrome profile, so it does not collide with the auditor's browser.
- The project's `.codex/config.toml` sets reasoning effort to `high`. The flag raises it to `xhigh` for this run.
- `approval_policy=never` stops Codex asking for approvals that `codex exec` cannot show. It stays inside the sandbox.
- The header of `build.log` shows the `session id`. Keep it for the fixes.

## 3. Audit

In Claude Code:

```text
/atlas-review Review atlas/guide-NN-studio against <base>. Use docs/lesson-pattern.md as the standard. Do not edit.
```

The audit also measures the prose between scenes and the page length, and completes every prediction and game in the browser.

## 4. Fix

Send the findings back to the same Codex session, with the same options as step 2:

```sh
codex exec resume <session id> "$(cat fix-prompt.md)" < /dev/null >> build.log 2>&1
```

Use [prompts/fix-lesson.md](prompts/fix-lesson.md) for `fix-prompt.md`. The auditor then checks only the fixes. Repeat until the audit says **Ready**.

## 5. Accept

Open the page and study one decision as a learner would. If it is good, push the branch and open a PR into the base branch. Then remove the worktree and stop any dev servers.
