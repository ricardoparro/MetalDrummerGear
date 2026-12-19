#!/usr/bin/env bash
# Roadie drain-the-queue runner (Watcher + Roadie combined, GitHub Actions).
# Implements EVERY eligible open issue (any label, or none) — NOT just `ai-fix`.
# Skips only human-flagged (`human`, `human-founder`), non-actionable
# (`wontfix`/`invalid`/`duplicate`/`question`), pre-triage (`seo-proposal`),
# hold (`do-not-merge`/`hold`/`wip`/`blocked`) and in-flight
# (`in-progress`/`pr-opened`/`needs-human`) issues. Picks all the rest, oldest
# first, finishing only when none remain. One issue → one branch → one PR
# (Closes #N). No per-run issue-count limit.
#
# The only stop conditions are:
#   (a) no eligible issue remains, or
#   (b) the wall-clock guard (default 320 min) trips — GitHub hard-kills jobs at
#       6h, so we exit cleanly before that and the next scheduled run resumes.
#
# Env: REPO, GH_TOKEN, CLAUDE_CODE_OAUTH_TOKEN (subscription auth — set instead of
#      ANTHROPIC_API_KEY to bill the Pro/Max plan, not the API).
#      Optional: CLAUDE_CODE_OAUTH_TOKEN_2 — a SECOND subscription used as backup.
#      The preferred token is always tried first; on a usage/rate limit the run
#      fails over to the backup for the rest of the run (see run_claude below).
#      Optional: WALL_CAP_MIN, PER_ISSUE_TIMEOUT, ROADIE_WORKER_OFFSET (distinct
#      per worker when run as a parallel fleet — see .github/workflows/roadie-night-fleet.yml),
#      CLAIM_SETTLE_SECS (see claim_issue below).
# Safe to run as N concurrent workers: each targets a different issue via the
# offset scheme below, then confirms the claim with claim_issue() (comment +
# settle delay) BEFORE doing any real work, so a colliding pick costs one
# cheap comment round-trip instead of a full Claude invocation + duplicate PR
# (#8668 — offsets alone let 2-3 workers converge on the same issue because
# the old guards, `in-progress` label + pushed branch, aren't visible to a
# sibling worker until well after the race window).
set -uo pipefail

REPO="${REPO:?REPO required}"
START=$(date +%s)
WALL_CAP=$(( ${WALL_CAP_MIN:-320} * 60 ))
PER_ISSUE_TIMEOUT="${PER_ISSUE_TIMEOUT:-1500}"   # 25 min per issue
# Parallel-fleet support: each concurrent worker passes a distinct offset so they
# claim DIFFERENT issues from the same eligible list, avoiding simultaneous
# double-picks. Workers still coordinate via the `in-progress` label + the
# pre-PR dup guard below. Single-worker runs leave this at 0 (no behaviour change).
ROADIE_WORKER_OFFSET="${ROADIE_WORKER_OFFSET:-${RALPH_WORKER_OFFSET:-0}}"
RUNS_DIR=".agents/roadie-runs"
mkdir -p "$RUNS_DIR"

declare -a DONE_PR=() DONE_HUMAN=() DONE_NOOP=() DONE_ERR=()
# Issues attempted in THIS run — never re-pick one in the same run. Without this,
# an issue that produces no commit (e.g. Claude throttled/erroring) is the oldest
# eligible issue again on the next loop iteration, so the run busy-loops on it for
# the whole wall-clock window (observed: 430× on one issue, 0 PRs, GitHub API
# rate-limit exhausted by the per-iteration gh calls).
declare -A TRIED=()
# Circuit breaker: consecutive no-op/error iterations. A burst means something
# global is wrong (Claude subscription rate-limit, bad token) — bail fast instead
# of grinding the whole queue and burning the GitHub API quota.
CONSEC_FAIL=0
NOOP_CIRCUIT="${NOOP_CIRCUIT:-12}"
# Dual-subscription failover. Set CLAUDE_CODE_OAUTH_TOKEN (preferred) and,
# optionally, CLAUDE_CODE_OAUTH_TOKEN_2 (backup). Each run starts on the
# preferred token; the FIRST time it hits a usage/rate limit we switch to the
# backup for the rest of THIS run (PRIMARY_DEAD), so the preferred plan is always
# used first and we only spend the backup once the preferred is exhausted. When
# both are limited the circuit breaker above bails the run.
ROADIE_TOKEN_PRIMARY="${CLAUDE_CODE_OAUTH_TOKEN:-}"
ROADIE_TOKEN_BACKUP="${CLAUDE_CODE_OAUTH_TOKEN_2:-}"
PRIMARY_DEAD=0
# Choose the model from the approved task type, never from a model name
# supplied in an issue. A worker switches back to Sonnet after failover.
CLAUDE_MODEL="${CLAUDE_MODEL:-}"
CLAUDE_CONTENT_MODEL="${CLAUDE_CONTENT_MODEL:-$CLAUDE_MODEL}"
model_for_issue() {
  case "$1" in
    "[Guitar/"*|"[Rig review/"*|"[Drum review/"*|"SEO:"*|"SEO batch:"*) printf '%s' "$CLAUDE_CONTENT_MODEL" ;;
    *) printf '%s' "$CLAUDE_MODEL" ;;
  esac
}
elapsed() { echo $(( $(date +%s) - START )); }
log() { echo "[$(date -u +%H:%M:%S)] $*"; }

# True if the claude output log looks like a subscription usage / rate limit.
looks_rate_limited() {
  grep -qiE "usage limit|rate.?limit|limit reached|too many requests|\b429\b|quota|overloaded|insufficient" "$1" 2>/dev/null
}

# Run claude for one issue with preferred→backup failover.
#   $1 = prompt file, $2 = output log, $3 = issue title. Returns claude's exit code.
run_claude() {
  local prompt="$1" out="$2" tok t0 dt rc model
  local -a args=()
  model=$(model_for_issue "$3")
  if (( PRIMARY_DEAD )) && [ -n "$ROADIE_TOKEN_BACKUP" ]; then
    tok="$ROADIE_TOKEN_BACKUP"
    model="$CLAUDE_MODEL"
  else
    tok="$ROADIE_TOKEN_PRIMARY"
  fi
  if [[ -n "$model" ]]; then args=(--model "$model"); fi
  if [[ "$model" == claude-fable-5-2 ]]; then args+=(--fallback-model claude-sonnet-5); fi
  log "Requested model ${model:-default}"
  t0=$(date +%s)
  CLAUDE_CODE_OAUTH_TOKEN="$tok" timeout "${PER_ISSUE_TIMEOUT}s" \
    claude --print --dangerously-skip-permissions "${args[@]}" < "$prompt" > "$out" 2>&1
  rc=$?
  dt=$(( $(date +%s) - t0 ))
  # Fail over to the backup once, retrying THIS issue, when the preferred token
  # is limited. Signal = an explicit limit message OR a non-zero exit that
  # returned almost instantly (a real implementation never finishes in <30s; a
  # ~7s non-zero exit is the throttle signature we observed).
  if (( ! PRIMARY_DEAD )) && [ -n "$ROADIE_TOKEN_BACKUP" ] && [ "$rc" -ne 0 ] \
     && { looks_rate_limited "$out" || (( dt < 30 )); }; then
    log "preferred Claude token looks limited (rc=$rc, ${dt}s) — failing over to backup token for the rest of this run"
    PRIMARY_DEAD=1
    args=()
    if [[ -n "$CLAUDE_MODEL" ]]; then args=(--model "$CLAUDE_MODEL"); fi
    t0=$(date +%s)
    CLAUDE_CODE_OAUTH_TOKEN="$ROADIE_TOKEN_BACKUP" timeout "${PER_ISSUE_TIMEOUT}s" \
      claude --print --dangerously-skip-permissions "${args[@]}" < "$prompt" > "$out" 2>&1
    rc=$?
  fi
  return $rc
}

# Return 0 for an existing reference, 1 for confirmed absence, 2 on
# lookup failure. An unavailable check must never authorize a new claim.
branch_exists_for() {
  local heads
  heads=$(git ls-remote --heads origin 2>/dev/null) || return 2
  awk '{print $2}' <<<"$heads" | grep -E "(^|[^0-9])$1([^0-9]|$)" >/dev/null
}
open_pr_for() {
  local pulls
  pulls=$(gh pr list --repo "$REPO" --state open --search "$1 in:title,body" --json number 2>/dev/null) || return 2
  if jq -e 'type == "array" and length == 0' <<<"$pulls" >/dev/null 2>&1; then return 1; fi
  jq -e 'type == "array" and length > 0' <<<"$pulls" >/dev/null 2>&1 || return 2
}
unworked() {
  local check
  for check in open_pr_for branch_exists_for; do
    "$check" "$1"
    case $? in
      0) return 1 ;;
      1) continue ;;
      *) return 2 ;;
    esac
  done
  return 0
}

# One eligibility rule for search, the direct issue read, and recovery.
ELIGIBILITY='def eligible:
  (.labels | type == "array") and all(.labels[]; .name | type == "string") and
  ([.labels[].name] as $names |
    ($names - ["human","human-founder","needs-human","in-progress","pr-opened","wontfix","invalid","duplicate","question","do-not-merge","hold","wip","blocked"]) == $names
    and (($names | index("seo-proposal") | not) or ($names | index("ai-fix"))));'

# Coordination-comment prefix used by claim_issue() below.
CLAIM_PREFIX="🤖 roadie-claim"

# Confirm (not just assume) this worker owns issue $1 before spending 25min of
# Claude time on it. Returns 0 if WE won the claim, nonzero for lost or
# unconfirmed claims. Never run Claude without the in-progress label.
#
# Why this is needed on top of next_issue()'s offset scheme (#8668): two
# workers can resolve the SAME offset to the SAME issue because the signals
# next_issue() relies on arrive too late to prevent it —
#   - `branch_exists_for` only sees a branch once it's PUSHED, which doesn't
#     happen until implement_issue() has already run Claude to completion (up
#     to PER_ISSUE_TIMEOUT=1500s). For that entire window a sibling worker's
#     next_issue() sees no branch at all.
#   - the `in-progress` label IS written immediately, but `gh issue list`
#     reads from a search index with no read-your-writes guarantee for a
#     DIFFERENT worker's near-simultaneous query, so a sibling can still see
#     the issue as eligible for a short window after the label lands.
# A uniquely-tokened comment plus a settle delay sidesteps both: comments are
# a direct resource (not a search index), so a re-read a few seconds later
# reliably sees every comment posted in that window, and sorting by
# (createdAt, id) deterministically picks one winner even when two workers
# post within the same second.
claim_issue() {
  local n="$1" token="$2" first settle since
  # Avoid posting a second claim on an already assigned or held issue.
  gh issue view "$n" --repo "$REPO" --json state,labels 2>/dev/null |
    jq -e "$ELIGIBILITY"' .state == "OPEN" and eligible' >/dev/null 2>&1 || return 1
  gh issue comment "$n" --repo "$REPO" --body "${CLAIM_PREFIX} ${token}" >/dev/null 2>&1 || return 1
  settle="${CLAIM_SETTLE_SECS:-5}"
  sleep "$settle"
  # `gh --jq` takes exactly one argument (the filter) and does NOT support a
  # preceding `--arg` the way the real `jq` binary does — passing one here
  # made `gh issue view` itself error out ("accepts 1 arg(s), received 4"),
  # so `first` was always empty and every claim silently lost, forever
  # (#8683: 15h+ total Roadie freeze, 0 PRs across day+night fleets since
  # this claim mechanism shipped in #8677). Fix: emit raw JSON from gh and
  # filter with the real `jq` binary, which does support --arg.
  #
  # Also scope to claim comments from THIS settle window only (now - settle -
  # buffer), not all-time history: a crashed/finished run's own stale claim
  # comment is still the oldest forever, so without this every future claim
  # on that issue would lose to a worker that no longer exists — permanent
  # poisoning, which is exactly what happened to #4753/#8648/#8669-8681 etc.
  # across the 6 runs this bug was live.
  since=$(( $(date -u +%s) - settle - 10 ))
  # The search index may still show an eligible issue after the first
  # worker's claim comment ages out. Check its current labels directly.
  first=$(gh issue view "$n" --repo "$REPO" --json comments,state,labels 2>/dev/null | \
            jq -r --arg p "$CLAIM_PREFIX" --argjson since "$since" "$ELIGIBILITY"'
              select(.state == "OPEN" and eligible) |
              [.comments[] | select(.body | startswith($p)) | select((.createdAt | fromdateiso8601) >= $since)]
              | sort_by(.createdAt, .id) | .[0].body // ""' 2>/dev/null) || return 1
  [ "$first" = "${CLAIM_PREFIX} ${token}" ] || return 1
  gh issue edit "$n" --repo "$REPO" --add-label in-progress >/dev/null 2>&1
}

# A worker has no remote branch while Claude is running. Only worker zero
# may recover a claim, after six hours of silence (both jobs time out at
# 350 minutes). Recheck the version and labels after the PR/branch reads.
reclaim_orphans() {
  (( ROADIE_WORKER_OFFSET == 0 )) || return 0
  local n stamp candidates
  local stale='def stale:
    (.updatedAt | fromdateiso8601?) <= (now - 21600) and
    any(.labels[]; .name == "in-progress") and
    (.labels |= map(select(.name != "in-progress")) | eligible);'
  candidates=$(gh issue list --repo "$REPO" --state open --limit 300 --json number,labels,updatedAt 2>/dev/null |
    jq -r "$ELIGIBILITY$stale"' .[] | select(stale) | [.number, .updatedAt] | @tsv' 2>/dev/null) || return 0
  while IFS=$'\t' read -r n stamp; do
    [[ "$n" =~ ^[1-9][0-9]*$ ]] || continue
    unworked "$n" || continue
    gh issue view "$n" --repo "$REPO" --json state,labels,updatedAt 2>/dev/null |
      jq -e --arg stamp "$stamp" "$ELIGIBILITY$stale"' .state == "OPEN" and .updatedAt == $stamp and stale' >/dev/null 2>&1 || continue
    if gh issue edit "$n" --repo "$REPO" --remove-label in-progress >/dev/null 2>&1; then
      log "Reclaimed stale in-progress on #$n"
    fi
  done <<<"$candidates"
}

# Oldest open issue (any label, or none) that is eligible and truly unworked.
# Hard-skip if it carries any blocking/human/non-actionable/in-flight label.
# `seo-proposal` is a SOFT skip — excluded only while awaiting CEO triage; once
# the CEO promotes it (adds `ai-fix`), it becomes eligible even if the
# seo-proposal label lingers.
next_issue() {
  local n; local -a claimable=()
  # Fetch first, into a variable, so a failed `gh issue list` (network blip, API
  # hiccup, transient auth error) is distinguishable from a genuinely empty
  # eligible list. Previously stderr was swallowed with 2>/dev/null directly in
  # the for-loop's command substitution, so a failed call and an empty queue
  # both looked like "0 claimable" — an entire 8-wide fleet run went idle on a
  # transient gh failure with no diagnostic trail (#4962).
  local issue_nums gh_rc
  issue_nums=$(gh issue list --repo "$REPO" --state open --limit 300 \
      --json number,labels 2>/dev/null |
      jq -r "$ELIGIBILITY"' [.[] | select(eligible)] | sort_by(.number) | .[].number' 2>/dev/null)
  gh_rc=$?
  if (( gh_rc != 0 )); then
    # next_issue's stdout is captured via `ISSUE=$(next_issue)` by the caller, so
    # this diagnostic must go to stderr — on stdout it would silently become
    # part of $ISSUE instead of reaching the run log.
    log "gh issue list failed (rc=$gh_rc) — treating as fetch error, not drained" >&2
    return 2
  fi
  for n in $issue_nums; do
    [ -n "${TRIED[$n]:-}" ] && continue   # already attempted this run — don't loop on it
    unworked "$n"
    case $? in
      0) ;;
      1) continue ;;
      *) log "Could not verify existing work for #$n" >&2; return 2 ;;
    esac
    claimable+=("$n")
    # Collect a few past our offset, then stop — no need to probe the whole queue.
    (( ${#claimable[@]} > ROADIE_WORKER_OFFSET + 1 )) && break
  done
  (( ${#claimable[@]} == 0 )) && return 1
  # This worker takes the issue at its offset. If fewer claimable issues remain
  # than the offset (tail of the queue), IDLE instead of falling back to the
  # oldest: that fallback made every worker converge on the same last issue and
  # ship duplicate PRs that BOTH merged (#4531 + #4532 for #4522 — created 21s
  # apart, inside the pre-PR dup-guard race window). For identical diffs that's
  # cosmetic; for content issues it double-lands two different implementations.
  # A lower-offset worker always covers the tail, so nothing is left behind.
  local idx=$ROADIE_WORKER_OFFSET
  (( idx >= ${#claimable[@]} )) && return 1
  echo "${claimable[$idx]}"; return 0
}

implement_issue() {
  local n="$1"
  TRIED[$n]=1   # record the attempt up-front so no outcome can cause a re-pick this run

  # Authoritative claim BEFORE any real work — see claim_issue() for why the
  # offset scheme alone isn't enough (#8668). A lost race means another
  # worker is already on this issue, which is the system working as
  # designed, not a failure — don't trip the circuit breaker.
  local claim_token
  claim_token="w${ROADIE_WORKER_OFFSET}-$$-$(date -u +%s)"
  if ! claim_issue "$n" "$claim_token"; then
    log "#$n claim lost or unconfirmed — skipping"
    DONE_NOOP+=("$n"); return
  fi

  git checkout -q main 2>/dev/null || git checkout -qB main origin/main
  git fetch -q origin main && git reset -q --hard origin/main
  local br
  br="roadie/issue-$n-$(date -u +%Y%m%d%H%M%S)"
  git checkout -qb "$br"

  gh issue view "$n" --repo "$REPO" --json title,body > "$RUNS_DIR/issue-$n.json"
  local title body
  title=$(jq -r .title "$RUNS_DIR/issue-$n.json")
  body=$(jq -r .body "$RUNS_DIR/issue-$n.json")

  {
    echo "# Task"; echo
    echo "Fix GitHub issue #${n}: ${title}"; echo
    echo "$body"; echo
    echo "---"; echo
    cat .roadie/AGENT.md
    echo; echo "---"; echo
    echo "## Instructions"; echo
    echo "1. Read the issue carefully. If it specifies files/templates, follow them field-for-field."
    echo "2. Make minimal, focused changes. Do NOT refactor unrelated code."
    echo "3. Validate: \`node --check\` any .js/.cjs you touched; run available tests."
    echo "4. Any external resource you embed (e.g. a YouTube id) MUST be real and verified —"
    echo "   never fabricate ids/links. Verify YouTube ids resolve (oEmbed 200) before using."
    echo "5. Commit with: \"fix: #${n} <one-line summary>\". Do NOT push or open a PR — the runner does that."
    echo "6. If blocked on a human decision or a guardrail, output one line: NEEDS_HUMAN: <reason> and stop."
    echo; echo "Output a 5-line summary when done: problem, files changed, fix, validation, follow-ups."
  } > "/tmp/roadie-$n.md"

  log "Running Roadie on #$n ($title)"
  local t_issue dt_issue
  t_issue=$(date +%s)
  run_claude "/tmp/roadie-$n.md" "$RUNS_DIR/issue-$n.log" "$title"
  local rc=$?
  dt_issue=$(( $(date +%s) - t_issue ))
  [ "$rc" = "124" ] && log "#$n timed out after ${PER_ISSUE_TIMEOUT}s"

  if grep -q '^NEEDS_HUMAN:' "$RUNS_DIR/issue-$n.log"; then
    local reason; reason=$(grep '^NEEDS_HUMAN:' "$RUNS_DIR/issue-$n.log" | head -1 | sed 's/^NEEDS_HUMAN: *//')
    gh issue comment "$n" --repo "$REPO" --body "🤖 Roadie stopped: ${reason}" >/dev/null 2>&1 || true
    gh issue edit "$n" --repo "$REPO" --remove-label in-progress --add-label needs-human >/dev/null 2>&1 || true
    DONE_HUMAN+=("$n"); return
  fi

  if [ -z "$(git log origin/main..HEAD --oneline 2>/dev/null)" ]; then
    # No commit produced. Do NOT comment on the issue — doing it every pass spammed
    # one issue with 2000+ comments and burned the GitHub API quota. Just log it;
    # the TRIED set stops us re-picking it this run, and the run summary records it.
    # Surface WHY. Claude's output goes to a per-issue file, so the run log used
    # to show only "no commits (rc=1)" — indistinguishable between "subscription
    # out of quota" (dies in ~1s), "agent refused", and "agent worked but shipped
    # nothing". Diagnosing the 2026-07-26→28 zero-PR stall meant inferring the
    # cause from step DURATION. One line of the actual output ends that guesswork.
    local why
    why=$(grep -m1 -iE "limit|quota|error|refus|unauthor|forbidden|NEEDS_HUMAN" "$RUNS_DIR/issue-$n.log" 2>/dev/null \
          | head -c 200 | tr -d '\r\n')
    [ -z "$why" ] && why=$(head -c 200 "$RUNS_DIR/issue-$n.log" 2>/dev/null | tr -d '\r\n')
    log "#$n produced no commits (rc=$rc, ${dt_issue}s) — skipping for this run${why:+ | claude said: $why}"
    gh issue edit "$n" --repo "$REPO" --remove-label in-progress >/dev/null 2>&1 || true
    DONE_NOOP+=("$n"); CONSEC_FAIL=$((CONSEC_FAIL+1)); return
  fi

  # Workflow-edit guard: the checkout token may be ROADIE_PAT (workflow scope),
  # so pushes CAN change .github/workflows/**. The repo is PUBLIC and Roadie
  # drains any open issue — without this gate, a stranger's issue could steer
  # Roadie into editing CI to exfiltrate secrets. Only ship workflow-touching
  # diffs when the issue was filed by the founder or our own agents.
  if git diff --name-only origin/main..HEAD 2>/dev/null | grep -q '^\.github/workflows/'; then
    local author
    author=$(gh issue view "$n" --repo "$REPO" --json author --jq '.author.login // ""' 2>/dev/null)
    author="${author#app/}"
    case "$author" in
      ricardoparro|github-actions*) ;;
      *)
        log "#$n edits .github/workflows/** but author '$author' is not trusted — handing to human"
        gh issue comment "$n" --repo "$REPO" --body "🤖 Roadie stopped: this change edits GitHub Actions workflows, which is only allowed for issues filed by the founder or internal agents. A human must review it." >/dev/null 2>&1 || true
        gh issue edit "$n" --repo "$REPO" --remove-label in-progress --add-label needs-human >/dev/null 2>&1 || true
        DONE_HUMAN+=("$n"); return
        ;;
    esac
  fi

  # Parallel-fleet dup guard: another worker may have opened a PR for this issue
  # between our claim and now. If so, discard our work rather than open a 2nd PR.
  local pr_state
  open_pr_for "$n"; pr_state=$?
  if (( pr_state != 1 )); then
    if (( pr_state == 2 )); then
      log "#$n PR lookup failed — preserving in-progress and skipping push"
      DONE_ERR+=("$n"); CONSEC_FAIL=$((CONSEC_FAIL+1)); return
    fi
    log "#$n already has a PR (raced by another worker) — discarding our branch"
    gh issue edit "$n" --repo "$REPO" --remove-label in-progress >/dev/null 2>&1 || true
    DONE_NOOP+=("$n"); CONSEC_FAIL=0; return   # a race means the system is working, not stuck
  fi

  if git push -q origin "$br" && \
     gh pr create --repo "$REPO" --base main --head "$br" \
       --title "fix: #${n} ${title}" \
       --body "Closes #${n}"$'\n\n'"Implemented autonomously by Roadie (cloud). Run #${GITHUB_RUN_ID:-local}." >/dev/null 2>&1; then
    gh issue edit "$n" --repo "$REPO" --remove-label in-progress --add-label pr-opened >/dev/null 2>&1 || true
    DONE_PR+=("$n"); CONSEC_FAIL=0; log "Opened PR for #$n"
  else
    gh issue edit "$n" --repo "$REPO" --remove-label in-progress >/dev/null 2>&1 || true
    DONE_ERR+=("$n"); CONSEC_FAIL=$((CONSEC_FAIL+1)); log "push/PR failed for #$n"
  fi
}

reclaim_orphans

while :; do
  if (( $(elapsed) > WALL_CAP )); then
    log "Wall-clock guard (${WALL_CAP}s) hit — exiting cleanly; next run resumes the drain."
    break
  fi
  ISSUE=$(next_issue); rc=$?
  if (( rc == 2 )); then
    log "Backing off 15s before retrying the issue fetch once..."
    sleep 15
    ISSUE=$(next_issue); rc=$?
  fi
  if (( rc == 2 )); then
    log "gh issue list failed again after retry — bailing this run without concluding the queue is drained; next run resumes."
    break
  fi
  (( rc != 0 )) && { log "No eligible issues remain — queue drained."; break; }
  implement_issue "$ISSUE"
  if (( CONSEC_FAIL >= NOOP_CIRCUIT )); then
    log "Circuit breaker: ${CONSEC_FAIL} consecutive no-ops/errors — likely Claude rate-limit or auth; bailing so we don't grind the queue or burn the GitHub API. Next run resumes."
    break
  fi
done

{
  echo "## 🤖 Roadie drain"
  echo "- Wall time: $(elapsed)s"
  echo "- PRs opened (${#DONE_PR[@]}): ${DONE_PR[*]:-none}"
  echo "- Handed to human (${#DONE_HUMAN[@]}): ${DONE_HUMAN[*]:-none}"
  echo "- No-op/retry (${#DONE_NOOP[@]}): ${DONE_NOOP[*]:-none}"
  echo "- Push/PR errors (${#DONE_ERR[@]}): ${DONE_ERR[*]:-none}"
} | tee -a "${GITHUB_STEP_SUMMARY:-/dev/stdout}"
