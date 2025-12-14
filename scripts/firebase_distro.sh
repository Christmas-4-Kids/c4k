#!/usr/bin/env bash
set -euo pipefail

usage() {
  cat <<'EOF'
Usage:
  mailchimp_emails_to_csv.sh -l <list_id> -t <bearer_token> [-o <output.csv>] [-c <count>] [-s <server_prefix>]

Examples:
  ./mailchimp_emails_to_csv.sh -l bd143a66cb -t "$MAILCHIMP_TOKEN" -o emails.csv
  ./mailchimp_emails_to_csv.sh -l bd143a66cb -t "$MAILCHIMP_TOKEN" -s us16

Notes:
  - Requires: jq, curl
  - server_prefix defaults to 'us16'
EOF
}

LIST_ID=""
TOKEN=""
OUT="emails.csv"
COUNT="999"
SERVER="us16"

while getopts ":l:t:o:c:s:h" opt; do
  case "$opt" in
    l) LIST_ID="$OPTARG" ;;
    t) TOKEN="$OPTARG" ;;
    o) OUT="$OPTARG" ;;
    c) COUNT="$OPTARG" ;;
    s) SERVER="$OPTARG" ;;
    h) usage; exit 0 ;;
    \?) echo "Unknown option: -$OPTARG" >&2; usage; exit 2 ;;
    :)  echo "Missing value for -$OPTARG" >&2; usage; exit 2 ;;
  esac
done

if [[ -z "$LIST_ID" || -z "$TOKEN" ]]; then
  echo "Error: list id (-l) and bearer token (-t) are required." >&2
  usage
  exit 2
fi

if ! command -v jq >/dev/null 2>&1; then
  echo "Error: jq is required. Install it first." >&2
  exit 1
fi

URL="https://${SERVER}.api.mailchimp.com/3.0/lists/${LIST_ID}/members?count=${COUNT}"

json="$(curl -sS --fail --location "$URL" \
  --header "Authorization: Bearer ${TOKEN}")"

{
  echo "email"
  jq -r '
    (.members // [])
    | map(.email_address // "")
    | .[]
  ' <<<"$json"
} > "$OUT"

echo "Wrote $(($(wc -l < "$OUT") - 1)) rows to: $OUT"
