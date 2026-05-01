#!/usr/bin/env bash
set -euo pipefail

HOST="oracle"
LOCAL_DIR="$(cd "$(dirname "$0")/src" && pwd)"
REMOTE_DIR="/var/www/psv6"
STAGE_DIR="/tmp/psv6-staging"

rsync -az --delete --exclude='.git' "$LOCAL_DIR/" "$HOST:$STAGE_DIR/"
ssh "$HOST" "sudo rsync -a --delete $STAGE_DIR/ $REMOTE_DIR/ \
  && sudo chown -R www-data:www-data $REMOTE_DIR \
  && rm -rf $STAGE_DIR"

echo "deployed to https://parasmittal.com"
