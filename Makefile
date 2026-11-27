# 공개 registry 의 검사와 index build(core docs/spec/registry.md). build 는 core 의 sok 를 쓴다.
.PHONY: build test check-development-manifest check-push install-hooks check-environment

SOK ?= sok
# The published index that the build carries releases from (docs/spec/registry.md#build). PREVIOUS= runs a first build that reads every release.
PREVIOUS ?= https://soksak-app.github.io/registry/index.json

# Builds index.json from the committed entry files. A release that the PREVIOUS index lists is carried with its recorded sha256;
# every other release is read and its sha256 and content are checked.
build:
	$(SOK) registry build . $(if $(PREVIOUS),--previous $(PREVIOUS))

# Checks releases against the development SDK pinned in package.json. This is
# separate from the public registry build and publication checks.
check-development-manifest: node_modules
	@test -n "$(INDEX)" || { echo "check-development-manifest needs INDEX=<registry index>" >&2; exit 2; }
	node scripts/check-plugin-manifests.mjs --index "$(INDEX)"

node_modules: package.json
	pnpm install
	touch node_modules

# The tests of the scripts and the document check (sok-check docs of the kit).
test: node_modules
	node --test --test-timeout=120000 test/
	pnpm exec sok-check docs
	pnpm exec sok-check commands

# The checks that a push needs: the commit messages and the checklist history of the pushed range, because a published
# commit is kept; CI runs the tests on the pushed commits.
# RANGE holds the commits of the pushed refs; the pre-push hook sets it, and it defaults to origin/main..HEAD.
check-push:
	pnpm exec sok-check commits "$(or $(RANGE),origin/main..HEAD)"
	pnpm exec sok-check docs --range "$(or $(RANGE),origin/main..HEAD)"

# Sets this repository to use .githooks, which checks commit messages and records at commit time.
install-hooks:
	@git config core.hooksPath .githooks

# The environment check of the installed cohort (G108): sok-test-app sets the index.json that make build writes in each published
# application, whose first run installs its starter pack from it, and runs environment/. It gates no release and is not part of make test.
check-environment: node_modules
	@test -f index.json || { echo "check-environment needs the index.json that make build writes" >&2; exit 2; }
	pnpm exec sok-test-app --index "$(CURDIR)/index.json" environment/cohort-upgrade.test.mjs
