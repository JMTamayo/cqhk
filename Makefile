# Common CQHK tasks. Run `make` to list them.

.DEFAULT_GOAL := help
.PHONY: help install ci-install dev build preview lint format typecheck test check clean reinstall

help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | \
		awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-12s\033[0m %s\n", $$1, $$2}'

install: ## Install dependencies
	npm install

ci-install: ## Install exactly what package-lock.json pins (as CI does)
	npm ci

dev: ## Start the dev server with live reload
	npm run dev

build: ## Build the site into build/client
	npm run build

preview: build ## Build and serve the production site at http://localhost:4173/cqhk/
	npm run preview

lint: ## Check code style and errors with Biome
	npm run lint

format: ## Fix formatting and import order with Biome
	npm run format

typecheck: ## Check TypeScript types
	npm run typecheck

test: ## Run the unit tests
	npm test

check: lint typecheck test build ## Run what CI runs: lint, types, tests and build

clean: ## Remove generated files (build output and React Router types)
	rm -rf build .react-router

reinstall: clean ## Remove node_modules and reinstall from scratch
	rm -rf node_modules
	npm install
