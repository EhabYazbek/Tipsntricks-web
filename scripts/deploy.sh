#!/usr/bin/env bash
set -euo pipefail

APP_DIR="${APP_DIR:-/opt/tipsntricks-web}"
BRANCH="${BRANCH:-main}"

echo "Preparing Tips & Tricks deployment in: ${APP_DIR}"

if [ ! -d "${APP_DIR}/.git" ]; then
  echo "ERROR: ${APP_DIR} is not a git checkout."
  echo "Clone the repository there first, then rerun this script."
  exit 1
fi

cd "${APP_DIR}"

if [ ! -f ".env" ]; then
  echo "ERROR: .env is missing."
  echo "Create .env from .env.example and fill production values before deploying."
  exit 1
fi

if ! git diff --quiet || ! git diff --cached --quiet; then
  echo "ERROR: Working tree has uncommitted changes. Deployment stopped."
  git status --short
  exit 1
fi

echo "Fetching latest ${BRANCH}..."
git fetch origin "${BRANCH}"

echo "Showing incoming commits. Review before continuing:"
git log --oneline --decorate HEAD.."origin/${BRANCH}" || true

read -r -p "Deploy origin/${BRANCH} now? Type 'deploy' to continue: " CONFIRM
if [ "${CONFIRM}" != "deploy" ]; then
  echo "Deployment cancelled."
  exit 0
fi

git pull --ff-only origin "${BRANCH}"

echo "Building and restarting Docker Compose services..."
docker compose build --pull
docker compose up -d

echo "Pruning dangling Docker images..."
docker image prune -f

echo "Health check:"
curl -fsS http://127.0.0.1:3000/api/health
echo
echo "Deployment complete."
