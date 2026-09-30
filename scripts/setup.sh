#!/usr/bin/env bash
set -euo pipefail

echo "=== Bootstrapping ProjectMate ==="

if [ ! -f server/.env ]; then
  echo "Creating server/.env..."
  cp server/.env.example server/.env
  SECRET1=$(node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))")
  SECRET2=$(node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))")
  sed -i.bak "s|development-jwt-access-secret-minimum-32-characters-required|$SECRET1|" server/.env && rm -f server/.env.bak
  sed -i.bak "s|development-jwt-refresh-secret-minimum-32-characters-required|$SECRET2|" server/.env && rm -f server/.env.bak
fi

if [ ! -f client/.env ]; then
  echo "Creating client/.env..."
  cp client/.env.example client/.env
fi

echo "Installing dependencies..."
npm install

echo "Starting PostgreSQL container..."
npm run db:up

echo "Waiting for database..."
node scripts/wait-for-db.js

echo "Generating Prisma Client and applying migrations..."
npm run db:generate
npm run db:migrate -- --name init
npm run db:seed

echo "=== ProjectMate is ready! ==="
echo "Run 'npm run dev' to start development servers."
