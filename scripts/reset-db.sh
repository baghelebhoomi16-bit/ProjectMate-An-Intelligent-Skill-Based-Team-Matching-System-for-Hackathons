#!/usr/bin/env bash
set -euo pipefail

if [ "${NODE_ENV:-development}" = "production" ]; then
  echo "ERROR: Refusing to reset database in production!"
  exit 1
fi

echo "Resetting development database..."
cd server
npx prisma migrate reset --force --skip-seed
npm run db:seed
echo "Database successfully reset and seeded."
