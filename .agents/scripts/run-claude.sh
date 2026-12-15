#!/usr/bin/env bash
# run-claude.sh — run `claude --print` with automatic failover between two
# Claude subscription tokens.
#
# Unattended requests can draw on enabled paid usage credits. Account
# failover only happens on an error, so it cannot enforce a spending limit.
# Use the CLI fallback within a session for model availability. On a quota
# rejection or fast failure try the second subscription with Sonnet.
#
# Usage:   <prompt-on-stdin> | .agents/scripts/run-claude.sh
# Reads the prompt from stdin and runs `claude --print --dangerously-skip-permissions`.
#
# Flags:
#   --self-test   exercise the limit-detection regex against fixtures; no network.
#
# Exit code: the exit code of whichever attempt produced a non-limit result;
#            1 if both subscriptions are limited or no token is configured.

set -uo pipefail

# Match the subscription-exhaustion wording the CLI emits, plus generic
# rate-limit / quota signals. Case-insensitive. The CLI varies the noun
# ("session limit", "Sonnet limit", "Opus limit", "usage limit") and the reset
# clause ("resets 11pm", "resets Jul 3"), so match "hit your … limit" broadly
# and any "· resets" clause rather than enumerating each variant.
looks_limited() {
  printf '%s' "${1:-}" | grep -qiE \
    'hit your .*limit|[a-z]+ limit ·|usage limit|rate.?limit|limit reached|· resets|too many requests|\b429\b|quota|overloaded'
}

self_test() {
  local fails=0 got
  check() { # desc, text, expect(0=limited,1=not)
    if looks_limited "$2"; then got=0; else got=1; fi
    if [ "$got" -eq "$3" ]; then echo "PASS — $1"; else echo "FAIL — $1 (got $got want $3)"; fails=$((fails+1)); fi
  }
  check "session limit msg"  "You've hit your session limit · resets 11pm (UTC)"   0
  check "Sonnet limit msg"   "You've hit your Sonnet limit · resets Jul 3, 3am (UTC)" 0
  check "Opus limit msg"     "You've hit your Opus limit · resets tomorrow"        0
  check "usage limit msg"    "Claude AI usage limit reached"                       0
  check "rate limit"         "rate_limit_error: please slow down"                  0
  check "429"                "Error: 429 Too Many Requests"                        0
  check "overloaded"         "overloaded_error"                                    0
  check "quota"              "quota exceeded for this org"                         0
  check "normal output"      "Done. Filed 3 proposals and logged decisions."      1
  check "empty output"       ""                                                    1
  if [ "$fails" -eq 0 ]; then echo "ALL PASS"; exit 0; else echo "$fails FAILED"; exit 1; fi
}

[ "${1:-}" = "--self-test" ] && self_test

PRIMARY="${CLAUDE_CODE_OAUTH_TOKEN:-}"
BACKUP="${CLAUDE_CODE_OAUTH_TOKEN_2:-}"
PROMPT="$(cat)"  # buffer stdin so the prompt can be replayed on the backup token

# Claude Code handles model availability within the same turn. Account
# exhaustion is separate. On quota failover reserve the backup for Sonnet.
CLAUDE_MODEL="${CLAUDE_MODEL:-}"
MODEL_ARGS=()
if [[ -n "$CLAUDE_MODEL" ]]; then
  MODEL_ARGS=(--model "$CLAUDE_MODEL")
  if [[ "$CLAUDE_MODEL" == claude-fable-5-2 ]]; then
    MODEL_ARGS+=(--fallback-model claude-sonnet-5)
  fi
fi
TOOL_ARGS=()
if [[ "${1:-}" == "--web-only" ]]; then
  TOOL_ARGS+=(--no-session-persistence --setting-sources "" --strict-mcp-config --tools WebSearch WebFetch --max-turns 24)
fi

if [ -z "$PRIMARY" ] && [ -z "$BACKUP" ]; then
  echo "[run-claude] No CLAUDE_CODE_OAUTH_TOKEN or CLAUDE_CODE_OAUTH_TOKEN_2 set." >&2
  exit 1
fi

# Run claude with a given token. Prints its combined output. Returns the CLI's
# exit code, or 10 when that exit looks like a subscription-limit hit — detected
# either by the limit wording OR by a fast non-zero exit (a limit/auth rejection
# returns in seconds, whereas a real agent run takes minutes), so failover still
# fires even when the CLI changes its limit message.
FASTFAIL_SECS="${RUN_CLAUDE_FASTFAIL_SECS:-25}"
run_with() {
  local token="$1" out rc start end dur
  start=$(date +%s)
  printf '[run-claude] requested model %s\n' "${MODEL_ARGS[1]:-default}" >&2
  out="$(printf '%s' "$PROMPT" | env -u CLAUDE_CODE_OAUTH_TOKEN_2 CLAUDE_CODE_OAUTH_TOKEN="$token" ANTHROPIC_API_KEY="" \
        claude --print --dangerously-skip-permissions "${MODEL_ARGS[@]}" "${TOOL_ARGS[@]}" 2>&1)"
  rc=$?
  end=$(date +%s)
  dur=$((end - start))
  # Keep a failed attempt out of the next attempt's structured response.
  if [ "$rc" -eq 0 ]; then printf '%s\n' "$out"; else printf '%s\n' "$out" >&2; fi
  if [ "$rc" -ne 0 ] && { looks_limited "$out" || [ "$dur" -lt "$FASTFAIL_SECS" ]; }; then
    if ! looks_limited "$out"; then
      echo "[run-claude] non-zero exit after ${dur}s (< ${FASTFAIL_SECS}s) — treating as a limit/auth failure." >&2
    fi
    return 10
  fi
  return "$rc"
}

if [ -n "$PRIMARY" ]; then
  run_with "$PRIMARY"; rc=$?
  if [ "$rc" -ne 10 ]; then exit "$rc"; fi
  if [[ "$CLAUDE_MODEL" == claude-fable-5-2 ]]; then
    MODEL_ARGS=(--model claude-sonnet-5)
  fi
  echo "[run-claude] Primary subscription hit its limit — failing over to backup token." >&2
fi

if [ -n "$BACKUP" ]; then
  run_with "$BACKUP"; rc=$?
  if [ "$rc" -eq 10 ]; then
    echo "[run-claude] Backup subscription is also limited — giving up this run." >&2
    exit 1
  fi
  exit "$rc"
fi

echo "[run-claude] Primary limited and no CLAUDE_CODE_OAUTH_TOKEN_2 configured." >&2
exit 1
