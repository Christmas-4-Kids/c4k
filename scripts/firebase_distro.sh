#!/usr/bin/env bash
set -euo pipefail

usage() {
  cat <<'EOF'
Usage:
  mailchimp_android_emails_to_csv.sh -l <list_id> -t <bearer_token> [-o <output.csv>] [-c <count>] [-s <server_prefix>]

Notes:
  - Excludes email_client = "iPhone" or "Apple Mail"
  - Requires: jq, curl
  - server_prefix defaults to 'us16'
EOF
}

LIST_ID=""
TOKEN=""
OUT="android_emails.csv"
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
    \?) echo "Unknown option: -$OPTARG" >&2; exit 2 ;;
    :)  echo "Missing value for -$OPTARG" >&2; exit 2 ;;
  esac
done

if [[ -z "$LIST_ID" || -z "$TOKEN" ]]; then
  echo "Error: list id (-l) and bearer token (-t) are required." >&2
  exit 2
fi

if ! command -v jq >/dev/null 2>&1; then
  echo "Error: jq is required." >&2
  exit 1
fi

URL="https://${SERVER}.api.mailchimp.com/3.0/lists/${LIST_ID}/members?count=${COUNT}"

json="$(curl -sS --fail --location "$URL" \
  --header "Authorization: Bearer ${TOKEN}")"

{
  echo "email"
  jq -r '
    (.members // [])
    | map(
        select(
          (.email_client // "") != "iPhone"
          and
          (.email_client // "") != "Apple Mail"
        )
        | .email_address
      )
    | .[]
  ' <<<"$json"
} > "$OUT"

echo "Wrote $(($(wc -l < "$OUT") - 1)) Android-targeted emails to: $OUT"
