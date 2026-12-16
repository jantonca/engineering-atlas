#!/usr/bin/env bash
# Runs the Codex steps of docs/lesson-workflow.md for one guide.
#
#   scripts/codex-lesson.sh build NN       build the guide from prompt.md, then commit
#   scripts/codex-lesson.sh review NN      review it in a fresh session, without edits
#   scripts/codex-lesson.sh fix NN [round] send review.md to the builder, then commit
#   scripts/codex-lesson.sh resume NN      continue an interrupted build, then commit
#   scripts/codex-lesson.sh direct NN FILE MESSAGE
#                                          send the art director's notes in FILE to the builder, then commit
#   scripts/codex-lesson.sh loop NN        build, then review and fix until Ready (three fixes at most)
#
# CODEX_MODEL and CODEX_EFFORT choose the model and reasoning effort for every step.
# CODEX_BIN chooses the Codex binary, for a model that needs a newer CLI than the one on PATH.
#
# The guide's worktree is /private/tmp/atlas-guide-NN. Prompts, logs, reports
# and screenshots live in /private/tmp/atlas-guide-NN-run, outside the repo.
set -euo pipefail

step=${1:?step: build, review, fix or loop}
nn=${2:?guide number, such as 02}
repo=$(cd "$(dirname "$0")/.." && pwd)
tree=/private/tmp/atlas-guide-$nn
run=/private/tmp/atlas-guide-$nn-run
port=4360
model=${CODEX_MODEL:-gpt-6.3-astra}
effort=${CODEX_EFFORT:-xhigh}
codex=${CODEX_BIN:-codex}

config=(
  -m "$model"
  -c sandbox_mode=workspace-write
  -c sandbox_workspace_write.network_access=true
  -c approval_policy=never
  # The project config sets "high"; the guides default to the deepest effort.
  -c model_reasoning_effort="$effort"
  # A temporary Chrome profile, so Codex never shares the auditor's browser.
  -c 'mcp_servers.chrome-devtools.args=["-y","chrome-devtools-mcp@latest","--isolated"]'
  # "$codex" exec cannot show approval requests; approve only the browser tools.
  -c mcp_servers.chrome-devtools.default_tools_approval_mode=approve
)

# The sandbox cannot always stop the dev server it started.
stop_server() { lsof -ti "tcp:$port" -sTCP:LISTEN | xargs kill 2>/dev/null || true; }

# Git is read-only inside the sandbox, so each round is committed here.
commit() {
  git -C "$tree" add -A
  git -C "$tree" diff --cached --quiet || git -C "$tree" commit -q -m "$1"
}

build() {
  "$codex" exec -C "$tree" "${config[@]}" -o "$run/build-report.md" "$(cat "$run/prompt.md")" \
    </dev/null >"$run/build.log" 2>&1
  stop_server
  commit "Rebuild guide $nn in the guide 01 design"
}

review() {
  mkdir -p "$run/shots"
  "$codex" exec -C "$tree" "${config[@]}" -o "$run/review.md" "$(cat "$run/review-prompt.md")" \
    </dev/null >>"$run/review.log" 2>&1
  stop_server
  if [ -n "$(git -C "$tree" status --porcelain)" ]; then
    echo "The reviewer changed files in $tree. Inspect them before going on." >&2
    exit 1
  fi
}

fix() {
  local round=$1 prompt
  prompt=$(awk -v nn="$nn" -v findings="$run/review.md" '
    index($0, "{{FINDINGS}}") { while ((getline line < findings) > 0) print line; next }
    { gsub(/\{\{NN\}\}/, nn); print }' "$repo/docs/prompts/fix-lesson.md")
  (cd "$tree" && "$codex" exec resume "$(session)" "${config[@]}" \
    -o "$run/fix-report-$round.md" "$prompt" </dev/null >>"$run/build.log" 2>&1)
  stop_server
  commit "Fix review findings for guide $nn, round $round"
}

# The builder's session id is in the header of the build log.
session() { sed -n 's/^session id: //p' "$run/build.log" | head -1; }

resume() {
  (cd "$tree" && "$codex" exec resume "$(session)" "${config[@]}" -o "$run/build-report.md" \
    "The build was interrupted. Check the current state of the worktree, then continue from where you stopped. Follow your first prompt and end with the report it asks for." \
    </dev/null >>"$run/build.log" 2>&1)
  stop_server
  commit "Continue the guide $nn build"
}

# A design checkpoint: the art director reviews a phase in the browser and sends notes.
direct() {
  local notes=${1:?file with notes} message=${2:?commit message}
  (cd "$tree" && "$codex" exec resume "$(session)" "${config[@]}" \
    -o "$run/direct-report-$(basename "$notes" .md).md" "$(cat "$notes")" </dev/null >>"$run/build.log" 2>&1)
  stop_server
  commit "$message"
}

ready() { head -1 "$run/review.md" | grep -qi '^[*_ ]*ready'; }

case $step in
  build) build ;;
  review) review ;;
  fix) fix "${3:-1}" ;;
  resume) resume ;;
  direct) direct "${3:-}" "${4:-}" ;;
  loop)
    build
    review
    for round in 1 2 3; do
      ready && break
      fix "$round"
      review
    done
    head -1 "$run/review.md" ;;
  *) echo "Unknown step: $step" >&2; exit 2 ;;
esac
