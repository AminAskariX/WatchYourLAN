.PHONY: build replace all

build:
	npm run build
	rm -f ../backend/internal/web/public/assets/*.js ../backend/internal/web/public/assets/*.css
	cp -r dist/assets/. ../backend/internal/web/public/assets/

# Kept for compatibility: Vite now emits the correct public asset base.
replace:
	@echo "Asset URLs are handled by Vite."

all: build replace
