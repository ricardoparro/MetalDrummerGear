#!/usr/bin/env bash
# Called in the disposable main checkout after each agent commits its state.
set -euo pipefail
export LC_ALL=C
metrics=.agents/ceo/metrics.md

snapshot_time() {
  git show "$1:$metrics" | sed -nE 's/.*last run ([0-9-]+ [0-9:]+) UTC.*/\1/p'
}

for attempt in 1 2 3 4; do
  git fetch --quiet origin main
  if ! git rebase origin/main; then
    # The digest and planning jobs produce the same snapshot independently.
    # Never auto-resolve edits to plans, decisions, code or any other file.
    if [[ "$(git diff --name-only --diff-filter=U)" != "$metrics" ]]; then
      echo "::error::Failed to rebase agent state. Inspect the conflicting files."
      exit 1
    fi
    remote_time=$(snapshot_time :2)
    local_time=$(snapshot_time :3)
    [[ -n "$remote_time" && -n "$local_time" ]] || exit 1
    if [[ "$local_time" > "$remote_time" ]]; then
      git checkout --theirs -- "$metrics"
    else
      git checkout --ours -- "$metrics"
    fi
    git add "$metrics"
    GIT_EDITOR=true git rebase --continue
  fi
  if git push origin HEAD:main; then
    echo "Agent state saved on attempt $attempt"
    exit 0
  fi
  sleep "$((attempt * 2))"
done
echo "::error::Failed to save agent state after four attempts."
exit 1
