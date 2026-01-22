#!/bin/bash
set -e

echo "🚀 Updating STAGING..."

git pull origin develop

docker exec staging-backend composer install
docker exec staging-backend php artisan migrate
docker exec staging-backend php artisan optimize:clear

docker exec staging-frontend npm install
docker compose -f docker-compose.staging.yml down
docker compose -f docker-compose.staging.yml build --no-cache frontend
docker compose -f docker-compose.staging.yml up -d

docker compose -f docker-compose.staging.yml restart backend frontend nginx

echo "✅ STAGING updated successfully"
