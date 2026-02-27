#!/usr/bin/env bash
set -euo pipefail

# Sanskarbot Slack Digest
# Gathers commits, kanban state, and open PRs across FlintK12 repos
# and posts a formatted summary to Slack via webhook.
#
# Usage: ./slack-digest.sh <friday|monday> [friday_snapshot_found]

MODE="${1:?Usage: slack-digest.sh <friday|monday> [friday_snapshot_found]}"
FRIDAY_SNAPSHOT_FOUND="${2:-false}"

ORG="FlintK12"
REPOS=("flint-v3" "flint-redesign" "academy" "flint-design")
PROJECT_NUMBER=1
KANBAN_SNAPSHOT="/tmp/kanban-snapshot.json"
FRIDAY_SNAPSHOT_DIR="/tmp/friday-snapshot"

# ─── Helpers ────────────────────────────────────────────────────────

truncate_text() {
  local text="$1"
  local max="${2:-2800}"
  if [ "${#text}" -gt "$max" ]; then
    echo "${text:0:$((max - 20))}...\n_(truncated)_"
  else
    echo "$text"
  fi
}

escape_json() {
  # Escape for JSON string value: backslash, double quote, newlines, tabs
  local s="$1"
  s="${s//\\/\\\\}"
  s="${s//\"/\\\"}"
  s="${s//$'\n'/\\n}"
  s="${s//$'\t'/\\t}"
  echo "$s"
}

post_to_slack() {
  local payload="$1"
  local response
  response=$(curl -sf -X POST -H 'Content-type: application/json' \
    --data "$payload" "$SLACK_WEBHOOK_URL" 2>&1) || {
    echo "ERROR: Slack post failed: $response"
    exit 1
  }
  echo "Slack post: $response"
}

# ─── Commits ────────────────────────────────────────────────────────

gather_commits() {
  local since="$1"
  local output=""

  for repo in "${REPOS[@]}"; do
    local commits
    commits=$(gh api "repos/${ORG}/${repo}/commits?since=${since}&per_page=100" \
      --jq '.[] | "• \(.commit.author.name): \(.commit.message | split("\n")[0])"' 2>/dev/null || echo "")

    if [ -n "$commits" ]; then
      output+="*${repo}*\n${commits}\n\n"
    fi
  done

  if [ -z "$output" ]; then
    output="No commits in this period."
  fi

  echo "$output"
}

# ─── Open PRs ───────────────────────────────────────────────────────

gather_prs() {
  local output=""

  for repo in "${REPOS[@]}"; do
    local prs
    prs=$(gh api "repos/${ORG}/${repo}/pulls?state=open&per_page=20" \
      --jq '.[] | "• <\(.html_url)|#\(.number)> \(.title) (@\(.user.login), \(.created_at | split("T")[0]))"' 2>/dev/null || echo "")

    if [ -n "$prs" ]; then
      output+="*${repo}*\n${prs}\n\n"
    fi
  done

  if [ -z "$output" ]; then
    output="No open PRs."
  fi

  echo "$output"
}

# ─── Kanban ─────────────────────────────────────────────────────────

gather_kanban() {
  # Query the GitHub Projects v2 board
  local query='query($org: String!, $num: Int!) {
    organization(login: $org) {
      projectV2(number: $num) {
        title
        items(first: 100) {
          nodes {
            id
            fieldValueByName(name: "Status") {
              ... on ProjectV2ItemFieldSingleSelectValue { name }
            }
            content {
              ... on Issue { number title state repository { nameWithOwner } }
              ... on PullRequest { number title state repository { nameWithOwner } }
              ... on DraftIssue { title }
            }
          }
        }
      }
    }
  }'

  local result
  result=$(gh api graphql -f query="$query" -f org="$ORG" -F num="$PROJECT_NUMBER" 2>/dev/null || echo "{}")

  # Extract items into a simplified JSON for snapshot/display
  echo "$result" | jq '[
    .data.organization.projectV2.items.nodes[]
    | select(.content != null)
    | {
        id: .id,
        status: (.fieldValueByName.name // "No Status"),
        number: (.content.number // null),
        title: (.content.title // "Draft"),
        state: (.content.state // "DRAFT"),
        repo: (.content.repository.nameWithOwner // null)
      }
  ]' 2>/dev/null || echo "[]"
}

format_kanban() {
  local kanban_json="$1"
  local output=""

  # Group by status
  local statuses
  statuses=$(echo "$kanban_json" | jq -r '[.[].status] | unique | .[]' 2>/dev/null || echo "")

  if [ -z "$statuses" ]; then
    echo "Could not fetch kanban data."
    return
  fi

  while IFS= read -r status; do
    local items
    items=$(echo "$kanban_json" | jq -r --arg s "$status" '
      [.[] | select(.status == $s)]
      | length as $count
      | "\($count) items"
    ')
    local item_list
    item_list=$(echo "$kanban_json" | jq -r --arg s "$status" '
      .[] | select(.status == $s)
      | if .number and .repo then "• <https://github.com/\(.repo)/issues/\(.number)|#\(.number)> \(.title)"
        elif .number then "• #\(.number) \(.title)"
        else "• \(.title)" end
    ')
    output+="*${status}* (${items})\n${item_list}\n\n"
  done <<< "$statuses"

  echo "$output"
}

# ─── Kanban Delta (Monday) ──────────────────────────────────────────

compute_kanban_delta() {
  local friday_json="$1"
  local monday_json="$2"
  local output=""

  # New items (in monday but not friday, by id)
  local new_items
  new_items=$(jq -n --argjson fri "$friday_json" --argjson mon "$monday_json" '
    ($fri | map(.id) | unique) as $fri_ids |
    [$mon[] | select(.id as $id | $fri_ids | index($id) | not)]
    | .[] | if .number and .repo then "• <https://github.com/\(.repo)/issues/\(.number)|#\(.number)> \(.title) → \(.status)"
      elif .number then "• #\(.number) \(.title) → \(.status)"
      else "• \(.title) → \(.status)" end
  ' 2>/dev/null || echo "")

  # Status changes (same id, different status)
  local moved_items
  moved_items=$(jq -n --argjson fri "$friday_json" --argjson mon "$monday_json" '
    ($fri | map({(.id): .status}) | add // {}) as $fri_map |
    [$mon[] | select($fri_map[.id] != null and $fri_map[.id] != .status)]
    | .[] | if .number and .repo then "• <https://github.com/\(.repo)/issues/\(.number)|#\(.number)> \(.title): \($fri_map[.id] // "?") → \(.status)"
      elif .number then "• #\(.number) \(.title): \($fri_map[.id] // "?") → \(.status)"
      else "• \(.title): \($fri_map[.id] // "?") → \(.status)" end
  ' 2>/dev/null || echo "")

  # Removed items (in friday but not monday)
  local removed_items
  removed_items=$(jq -n --argjson fri "$friday_json" --argjson mon "$monday_json" '
    ($mon | map(.id) | unique) as $mon_ids |
    [$fri[] | select(.id as $id | $mon_ids | index($id) | not)]
    | .[] | if .number and .repo then "• <https://github.com/\(.repo)/issues/\(.number)|#\(.number)> \(.title)"
      elif .number then "• #\(.number) \(.title)"
      else "• \(.title)" end
  ' 2>/dev/null || echo "")

  if [ -n "$new_items" ]; then
    output+="*New items:*\n${new_items}\n\n"
  fi
  if [ -n "$moved_items" ]; then
    output+="*Status changes:*\n${moved_items}\n\n"
  fi
  if [ -n "$removed_items" ]; then
    output+="*Removed/completed:*\n${removed_items}\n\n"
  fi

  if [ -z "$output" ]; then
    output="No kanban changes since Friday."
  fi

  echo "$output"
}

# ─── Build Slack Payload ────────────────────────────────────────────

build_friday_payload() {
  local commits_text="$1"
  local kanban_text="$2"
  local prs_text="$3"

  commits_text=$(truncate_text "$commits_text")
  kanban_text=$(truncate_text "$kanban_text")
  prs_text=$(truncate_text "$prs_text")

  local commits_escaped kanban_escaped prs_escaped
  commits_escaped=$(escape_json "$commits_text")
  kanban_escaped=$(escape_json "$kanban_text")
  prs_escaped=$(escape_json "$prs_text")

  cat <<PAYLOAD
{
  "blocks": [
    {
      "type": "header",
      "text": {"type": "plain_text", "text": "Sanskarbot Friday Digest"}
    },
    {
      "type": "section",
      "text": {"type": "mrkdwn", "text": "*Commits (last 7 days)*\n${commits_escaped}"}
    },
    {"type": "divider"},
    {
      "type": "section",
      "text": {"type": "mrkdwn", "text": "*Kanban Board*\n${kanban_escaped}"}
    },
    {"type": "divider"},
    {
      "type": "section",
      "text": {"type": "mrkdwn", "text": "*Open PRs*\n${prs_escaped}"}
    },
    {"type": "divider"},
    {
      "type": "context",
      "elements": [{"type": "mrkdwn", "text": "Open Claude Code and say \`Friday digest\` for full Sanskarbot analysis."}]
    }
  ]
}
PAYLOAD
}

build_monday_payload() {
  local delta_text="$1"
  local commits_text="$2"
  local prs_text="$3"

  delta_text=$(truncate_text "$delta_text")
  commits_text=$(truncate_text "$commits_text")
  prs_text=$(truncate_text "$prs_text")

  local delta_escaped commits_escaped prs_escaped
  delta_escaped=$(escape_json "$delta_text")
  commits_escaped=$(escape_json "$commits_text")
  prs_escaped=$(escape_json "$prs_text")

  cat <<PAYLOAD
{
  "blocks": [
    {
      "type": "header",
      "text": {"type": "plain_text", "text": "Sanskarbot Monday Digest"}
    },
    {
      "type": "section",
      "text": {"type": "mrkdwn", "text": "*Kanban Delta (since Friday)*\n${delta_escaped}"}
    },
    {"type": "divider"},
    {
      "type": "section",
      "text": {"type": "mrkdwn", "text": "*Weekend Commits*\n${commits_escaped}"}
    },
    {"type": "divider"},
    {
      "type": "section",
      "text": {"type": "mrkdwn", "text": "*Open PRs*\n${prs_escaped}"}
    },
    {"type": "divider"},
    {
      "type": "context",
      "elements": [{"type": "mrkdwn", "text": "Open Claude Code and say \`Monday digest\` for Sanskarbot's full analysis and recommendations."}]
    }
  ]
}
PAYLOAD
}

# ─── Main ───────────────────────────────────────────────────────────

main() {
  echo "Running ${MODE} digest..."

  if [ "$MODE" = "friday" ]; then
    # Commits from last 7 days
    local since
    since=$(date -u -d "7 days ago" '+%Y-%m-%dT%H:%M:%SZ' 2>/dev/null \
      || date -u -v-7d '+%Y-%m-%dT%H:%M:%SZ')

    echo "Gathering commits since ${since}..."
    local commits
    commits=$(gather_commits "$since")

    echo "Gathering kanban state..."
    local kanban_json
    kanban_json=$(gather_kanban)
    # Save snapshot for Monday delta
    echo "$kanban_json" > "$KANBAN_SNAPSHOT"
    local kanban_text
    kanban_text=$(format_kanban "$kanban_json")

    echo "Gathering open PRs..."
    local prs
    prs=$(gather_prs)

    echo "Posting to Slack..."
    local payload
    payload=$(build_friday_payload "$commits" "$kanban_text" "$prs")
    post_to_slack "$payload"

  elif [ "$MODE" = "monday" ]; then
    # Weekend commits (since Friday ~4pm CT = Saturday 00:00 UTC-ish, use 3 days)
    local since
    since=$(date -u -d "3 days ago" '+%Y-%m-%dT%H:%M:%SZ' 2>/dev/null \
      || date -u -v-3d '+%Y-%m-%dT%H:%M:%SZ')

    echo "Gathering weekend commits since ${since}..."
    local commits
    commits=$(gather_commits "$since")

    echo "Gathering current kanban state..."
    local kanban_json
    kanban_json=$(gather_kanban)

    # Compute delta if Friday snapshot exists
    local delta_text
    if [ "$FRIDAY_SNAPSHOT_FOUND" = "true" ] && [ -f "${FRIDAY_SNAPSHOT_DIR}/kanban-snapshot.json" ]; then
      echo "Computing kanban delta from Friday snapshot..."
      local friday_json
      friday_json=$(cat "${FRIDAY_SNAPSHOT_DIR}/kanban-snapshot.json")
      delta_text=$(compute_kanban_delta "$friday_json" "$kanban_json")
    else
      echo "No Friday snapshot found — showing current state instead."
      delta_text="_(No Friday baseline available — showing current board)_\n\n$(format_kanban "$kanban_json")"
    fi

    echo "Gathering open PRs..."
    local prs
    prs=$(gather_prs)

    echo "Posting to Slack..."
    local payload
    payload=$(build_monday_payload "$delta_text" "$commits" "$prs")
    post_to_slack "$payload"

  else
    echo "ERROR: Unknown mode '${MODE}'. Use 'friday' or 'monday'."
    exit 1
  fi

  echo "Done."
}

main
