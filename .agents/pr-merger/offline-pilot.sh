#!/usr/bin/env bash
# Run from the repo root, or pipe this file followed by merge.sh into bash -s
# with the --stream flag. No checkout, credentials, or runner registration needed.
set -euo pipefail

pilot() {
  local source
  if [[ ${1:-} == --stream ]]; then
    source=$(cat)
  else
    source=$(cat .agents/pr-merger/merge.sh)
  fi
  bwrap --unshare-all --die-with-parent --new-session --clearenv \
    --setenv PATH /tmp/bin:/usr/bin --setenv HOME /tmp \
    --ro-bind /usr/bin /usr/bin --ro-bind /usr/lib /usr/lib \
    --symlink usr/bin /bin --symlink usr/lib /lib --ro-bind /lib64 /lib64 \
    --proc /proc --dev /dev --tmpfs /tmp --chdir /tmp \
    -- /bin/bash --noprofile --norc -c '
      set -euo pipefail
      test ! -e /var/run/docker.sock
      test ! -d /home
      test "$(tail -n +3 /proc/net/dev | wc -l)" = 1
      grep -q "lo:" /proc/net/dev
      mkdir /tmp/bin
      # Ubuntu ships /usr/bin/awk as a symlink outside our namespace.
      if [[ ! -x /usr/bin/awk ]]; then ln -s /usr/bin/gawk /tmp/bin/awk; fi
      cat > /tmp/fixture
      bash /tmp/fixture
    ' <<PAYLOAD
$(cat <<'FIXTURE'
set -euo pipefail
cat > /tmp/bin/gh <<'FAKE'
#!/bin/bash
case "$*" in
  "pr list "*"--jq length") exit 2 ;;
  "pr list "*) if [[ -e /tmp/deny ]]; then exit 1; fi; if [[ -f /tmp/would-merge ]]; then echo "[]"; exit 0; fi; echo '[{"number":1},{"number":2},{"number":3},{"number":4},{"number":6},{"number":7},{"number":5}]' ;;
  "pr view "*"--json comments"*) exit 1 ;;
  "pr view "*"--json body,title"*) exit 0 ;;
  "pr view "*)
    case "$3" in
      1) echo '{"isDraft":true}' ;;
      2) echo '{"labels":[{"name":"hold"}]}' ;;
      *) echo '{"mergeable":"MERGEABLE","mergeStateStatus":"CLEAN"}' ;;
    esac | jq --arg sha "test-$3" '{state:"OPEN",baseRefName:"main",labels:[],isDraft:false,headRefOid:$sha} + .' ;;
  "api "*"check-runs"*)
    case "$2" in
      */test-3/*) printf "Bundle budget + homepage request graph\tin_progress\t\t\n" ;;
      */test-4/*) printf "Bundle budget + homepage request graph\tcompleted\tfailure\t\n" ;;
      */test-5/*) printf "Bundle budget + homepage request graph\tcompleted\tsuccess\t\nCheck vercel.json bot-UA rewrites vs api/meta handlers\tcompleted\tsuccess\t\nRegenerate public/llms and diff against committed output\tcompleted\tsuccess\t\n" ;;
      */test-7/*) printf "Bundle budget + homepage request graph\tcompleted\tsuccess\t\n" ;;
    esac ;;
  "api repos/offline/demo/commits/test-6 "*) echo '2020-01-01T00:00:00Z' ;;
  "api repos/offline/demo/pulls/6/files?"*) echo '{"filename":"packages/frontend/data/drums.js","status":"modified"}' ;;
  "api repos/offline/demo/pulls/6 "*) echo '["test-6",1]' ;;
  "api repos/offline/demo/commits/test-7 "*) echo '2020-01-01T00:00:00Z' ;;
  "api repos/offline/demo/pulls/7/files?"*) echo '{"filename":"packages/frontend/data/drummerComparisons.js","status":"modified"}' ;;
  "api repos/offline/demo/pulls/7 "*) echo '["test-7",1]' ;;
  "api "*) date -u +%FT%TZ ;;
  "pr comment 4 "*) exit 0 ;;
  "pr merge 5 "*"--match-head-commit test-5") echo 5 >> /tmp/would-merge ;;
  *) echo unexpected >> /tmp/unexpected; exit 1 ;;
esac
FAKE
chmod 700 /tmp/bin/gh
cat > /tmp/merge.sh <<'MERGER'
FIXTURE
)
$source
MERGER
GITHUB_STEP_SUMMARY=/tmp/report REPO=offline/demo timeout 12s bash /tmp/merge.sh
test ! -f /tmp/unexpected
test "\$(cat /tmp/would-merge)" = 5
grep -Fq '#1 held (draft)' /tmp/report
grep -Fq '#2 held (blocking label)' /tmp/report
grep -Fq '#3 CI gate still running' /tmp/report
grep -Fq '#4 HELD' /tmp/report
grep -Fq '#6 CI gate still running' /tmp/report
grep -Fq '#7 CI gate still running' /tmp/report
touch /tmp/deny
if REPO=offline/demo timeout 12s bash /tmp/merge.sh > /tmp/denied; then exit 1; fi
grep -Fq 'Cannot read PR queue' /tmp/denied
echo 'PASS: offline merger simulated seven PRs. Only the green fixture would merge. Missing checks defer. Queue errors stop the job.'
PAYLOAD
}
pilot "$@"
