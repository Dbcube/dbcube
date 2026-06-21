#!/usr/bin/env bash
# ============================================================
# db.sh — start/stop local databases for trying Dbcube.
# Usage:
#   ./scripts/db.sh up [postgres|mysql|mongo]   # start one (default: all)
#   ./scripts/db.sh down                        # stop and wipe volumes
#   ./scripts/db.sh status                      # list containers
# ============================================================
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
COMPOSE="docker compose -f $ROOT_DIR/docker/docker-compose.yml"

cmd="${1:-up}"
svc="${2:-}"

case "$cmd" in
  up)     $COMPOSE up -d --wait $svc; echo "✓ databases up"; $COMPOSE ps ;;
  down)   $COMPOSE down -v; echo "✓ databases down (volumes removed)" ;;
  status) $COMPOSE ps ;;
  *) echo "Usage: ./scripts/db.sh [up|down|status] [postgres|mysql|mongo]" >&2; exit 1 ;;
esac
