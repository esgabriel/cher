#!/bin/sh
set -e

echo "⏳ Checking Laravel installation..."

if [ ! -f artisan ]; then
  echo "📦 Laravel not found, installing..."
  composer create-project laravel/laravel /tmp/laravel
  cp -R /tmp/laravel/. .
  rm -rf /tmp/laravel
else
  echo "✅ Laravel already installed"
fi

if [ ! -f .env ]; then
  cp .env.example .env
fi

php artisan key:generate --force || true
php artisan migrate --force || true

exec php artisan serve --host=0.0.0.0 --port=8000
