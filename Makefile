.PHONY: help setup \
	local-up local-down local-restart local-build local-logs \
	staging-up staging-down staging-build staging-logs \
	prod-up prod-down prod-build prod-logs \
	shell-backend shell-frontend shell-nginx \
	install-backend install-frontend \
	artisan composer-install composer-update \
	npm-install npm-build \
	ssl-staging ssl-production ssl-renew-staging ssl-renew-production \
	clean prune stats

# ─────────────────────────────────────────────
# Colors
BLUE=\033[0;34m
NC=\033[0m

# ─────────────────────────────────────────────
# Environment selector
ENV ?= local

LOCAL_COMPOSE=docker-compose.local.yml
STAGING_COMPOSE=docker-compose.staging.yml
PROD_COMPOSE=docker-compose.production.yml

ifeq ($(ENV),local)
	COMPOSE_FILE=$(LOCAL_COMPOSE)
endif
ifeq ($(ENV),staging)
	COMPOSE_FILE=$(STAGING_COMPOSE)
endif
ifeq ($(ENV),production)
	COMPOSE_FILE=$(PROD_COMPOSE)
endif

DC=docker compose -f $(COMPOSE_FILE)

# ─────────────────────────────────────────────
help: ## Show this help message
	@echo '${BLUE}Available commands:${NC}'
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | \
	awk 'BEGIN {FS = ":.*?## "}; {printf "  ${BLUE}%-30s${NC} %s\n", $$1, $$2}'

# ─────────────────────────────────────────────
# MAIN ENTRYPOINT
setup: local-build local-up install-backend install-frontend ## Full setup
	@echo ""
	@echo "✅ Setup complete"
	@echo "➡ Frontend: http://localhost:5173"
	@echo "➡ API:      http://localhost/api"
	@echo ""

# ─────────────────────────────────────────────
# LOCAL ENVIRONMENT
local-up:
	$(DC) up -d

local-down:
	$(DC) down

local-restart:
	@$(MAKE) local-down ENV=$(ENV)
	@$(MAKE) local-up ENV=$(ENV)

local-build:
	$(DC) build

local-logs:
	$(DC) logs -f

# ─────────────────────────────────────────────
# STAGING
staging-up:
	ENV=staging $(MAKE) local-up

staging-down:
	ENV=staging $(MAKE) local-down

staging-build:
	ENV=staging $(MAKE) local-build

staging-logs:
	ENV=staging $(MAKE) local-logs

# ─────────────────────────────────────────────
# PRODUCTION
prod-up:
	ENV=production $(MAKE) local-up

prod-down:
	ENV=production $(MAKE) local-down

prod-build:
	ENV=production $(MAKE) local-build

prod-logs:
	ENV=production $(MAKE) local-logs

# ─────────────────────────────────────────────
# SHELL ACCESS
shell-backend:
	$(DC) exec backend sh

shell-frontend:
	$(DC) exec frontend sh

shell-nginx:
	$(DC) exec nginx sh

# ─────────────────────────────────────────────
# INSTALLATION

install-frontend: ## Create React (Vite) + install deps automatically
	@echo "⏳ Checking React project..."
	@if [ ! -f frontend/package.json ]; then \
		echo "📦 React not found, creating Vite project..." ; \
		docker compose -f $(COMPOSE_FILE) run --rm frontend sh -c "\
			npm create vite@latest . -- --template react --yes && \
			npm install \
		" ; \
	else \
		echo "✅ React project already exists"; \
		echo "📦 Installing dependencies (if needed)..." ; \
		$(DC) exec frontend npm install ; \
	fi

# ─────────────────────────────────────────────
# LARAVEL COMMANDS
artisan:
	$(DC) exec backend php artisan $(cmd)

composer-install:
	$(DC) exec backend composer install

composer-update:
	$(DC) exec backend composer update

laravel-cache-clear:
	$(DC) exec backend php artisan optimize:clear

# ─────────────────────────────────────────────
# REACT COMMANDS
npm-install:
	$(DC) exec frontend npm install

npm-build:
	$(DC) exec frontend npm run build

# ─────────────────────────────────────────────
# SSL / CERTBOT
ssl-staging:
	ENV=staging $(MAKE) ssl-run

ssl-production:
	ENV=production $(MAKE) ssl-run

ssl-run:
	$(DC) exec certbot certbot certonly \
	--webroot -w /var/www/certbot \
	-d $(FRONT_SUBDOMAIN) -d $(API_SUBDOMAIN) \
	--email $(SSL_EMAIL) --agree-tos --non-interactive

ssl-renew-staging:
	ENV=staging $(MAKE) ssl-renew

ssl-renew-production:
	ENV=production $(MAKE) ssl-renew

ssl-renew:
	$(DC) exec certbot certbot renew

# ─────────────────────────────────────────────
# CLEANUP & MONITORING
clean:
	docker compose -f $(LOCAL_COMPOSE) down -v --remove-orphans
	docker compose -f $(STAGING_COMPOSE) down -v --remove-orphans
	docker compose -f $(PROD_COMPOSE) down -v --remove-orphans

prune:
	docker system prune -af --volumes

stats:
	docker stats

### Git
git-pull: ## Pull latest changes from git
	@echo "🔄 Pulling latest changes from git..."
	git pull

## Instalar dependencias
install-backend: ## Install Laravel dependencies
	@echo "📦 Installing Laravel dependencies..."
	$(DC) exec backend composer install --no-interaction --prefer-dist --optimize-autoloader

install-frontend-force: ## Force install React dependencies
	@echo "📦 Installing React dependencies..."
	$(DC) exec frontend npm install

## Optimizar Laravel
laravel-optimize:
	@echo "⚡ Optimizing Laravel..."
	$(DC) exec backend php artisan key:generate --force || true
	$(DC) exec backend php artisan migrate --force || true
	$(DC) exec backend php artisan optimize


### Deploy Staging
staging-deploy: ## Full deploy to staging (git + build + deps)
	@echo "🚀 Deploying STAGING environment..."
	@$(MAKE) git-pull
	@$(MAKE) staging-build
	@$(MAKE) staging-up
	@$(MAKE) install-backend ENV=staging
	@$(MAKE) install-frontend-force ENV=staging
	@$(MAKE) laravel-optimize ENV=staging
	@echo "✅ STAGING deploy completed successfully"
