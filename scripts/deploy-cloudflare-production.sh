#!/usr/bin/env bash
set -euo pipefail

: "${CLOUDFLARE_ACCOUNT_ID:?Set the Cloudflare account ID}"
: "${CLOUDFLARE_API_TOKEN:?Set the Cloudflare API token}"
projects_url="https://api.cloudflare.com/client/v4/accounts/$CLOUDFLARE_ACCOUNT_ID/pages/projects"
auth_header="Authorization: Bearer $CLOUDFLARE_API_TOKEN"
response=$(mktemp)
trap 'rm -f "$response"' EXIT

for edition in miauabit meowabit; do
  project="$edition-de"
  directory="dist/cloudflare-production/$edition"
  code=$(curl --silent --show-error --header "$auth_header" \
    --output "$response" --write-out '%{http_code}' "$projects_url/$project")

  case "$code" in
    200) ;;
    404)
      curl --fail-with-body --silent --show-error --header "$auth_header" \
        --header 'Content-Type: application/json' --request POST \
        --data "$(jq -nc --arg project "$project" '{name:$project, production_branch:"main"}')" \
        --output "$response" "$projects_url"
      ;;
    *)
      printf 'Could not read Cloudflare Pages project %s (HTTP %s).\n' "$project" "$code" >&2
      exit 1
      ;;
  esac

  branch=$(jq -er '.result.production_branch | select(type == "string" and length > 0)' "$response")
  hostname=$(jq -er '.result.subdomain | select(test("^[a-z0-9-]+[.]pages[.]dev$"))' "$response")
  npm exec --yes --package=wrangler@4.107.1 -- wrangler pages deploy "$directory" \
    --project-name "$project" --branch "$branch"

  url="https://$hostname/?revision=${GITHUB_SHA:-}"
  # The Pages hostname can briefly return 522 after its first deployment.
  for attempt in 1 2 3 4 5 6; do
    if curl --fail --silent --show-error --max-time 15 --output "$response" "$url" &&
       cmp -s "$directory/index.html" "$response"; then
      printf 'Verified %s at %s\n' "$edition" "$url"
      break
    fi
    if [[ "$attempt" -eq 6 ]]; then
      printf 'Could not verify the deployed homepage at %s\n' "$url" >&2
      exit 1
    fi
    sleep 5
  done
done
