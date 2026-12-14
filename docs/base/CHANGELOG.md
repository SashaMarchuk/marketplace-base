# Changelog

All notable changes to open-marketplace (named `marketplace-base` before 0.5.0). Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow [SemVer](https://semver.org/).

A release that renames, moves or reclassifies a path you own, or changes an S file schema, has a **Migration** note here and, if needed, a script in `.mb/migrations/<x.y.z>.mjs` that `./mb base-update` runs for you.

## [Unreleased]

## [0.5.0] - 2026-12-14

### Changed

- The repo is renamed from `marketplace-base` to `open-marketplace`. GitHub redirects the old web links, clones, `git fetch` and the API, so a derived marketplace keeps working with nothing done by hand. Optional: set `base.url` in your `marketplace.config.json` to the open-marketplace URL; the next `./mb base-update` records it in `.mb-lock.json`. The README, docs, seeds, tool messages and tests use the new name. The tool (`mb`), `.mb-lock.json` and `.mb/` keep their names.
- The base's own marketplace is now named `open-marketplace` (display name "Open Marketplace"). This matters only if you installed the example plugins from the base itself: they are now `<plugin>@open-marketplace`, and their config folder is `.open-marketplace/` (was `.marketplace-base/`). A derived marketplace keeps its own name and config folder.
- `mb init` treats both names as the base: it refuses either as `--name`, accepts a fresh copy of an older tag, and still warns when `origin` points at the base through the old URL.

## [0.4.0] - 2026-12-14

### Added

- `config.noRuntime` in `plugin.src.json`: with `"defaults"`, the generated Configuration block tells the skill to use the shipped defaults when the resolver cannot run, instead of the FALLBACK.md merger tiers. A policy block (exit 4) still stops. Without the key the block is unchanged.
- Docs: the optional `<p>-flow` skill for named saved setups, the "Named entries" config recipe (one-element arrays, whole-entry writes, refuse a name another layer holds), and how to keep host-specific notes in `references/hosts/<host>.md`.

## [0.3.1] - 2026-12-13

### Fixed

- A plugin's `displayName` also goes into its entry in `.claude-plugin/marketplace.json`, so the title shows before install as it did in a hand-written marketplace.

## [0.3.0] - 2026-12-13

### Added

- `displayName` and `dependencies` in `plugin.src.json`. They go only into `.claude-plugin/plugin.json`, so a migrated marketplace keeps a plugin's title and the plugins Claude Code installs with it. CHK-03 rejects a dependency that is not a plugin of the marketplace.
- CHK-08: a line containing `mb-allow-escape: <reason>` is exempt, like `mb-allow-leak` in CHK-20, for path-traversal test fixtures and changelog examples.

## [0.2.1] - 2026-12-12

### Fixed

- The `USAGE.md` seed lists Copilot CLI, Antigravity, Gemini CLI, Pi and `npx skills add`, so a new marketplace documents them too (0.2.0 changed only the base's own `USAGE.md`).
- The Pi `package.json` leaves out included plugins that have no skills.

## [0.2.0] - 2026-12-12

### Added

- Any agent: `mb gen` also writes `gemini-extension.json` and `.antigravity-plugin/plugin.json` per plugin, and a root `package.json` that makes the marketplace a Pi package. All come from `plugin.src.json`; `mb gen --check` and CHK-10 catch drift.
- `hosts` in `marketplace.config.json` (`antigravity`, `gemini`, `pi`; on by default). A host switched off loses its generated files.
- README and catalog install text for Copilot CLI, Antigravity, Gemini CLI, Pi and any Agent Skills reader (`npx skills add`).
- `docs/base/hosts.md`: what was verified on each agent CLI, with versions.

### Migration

- After `./mb base-update`, run `./mb gen` and commit the new files. If your repo already has a `package.json`, gen leaves it alone and says so: add a `pi` key yourself or set `"hosts": { "pi": false }`.

### Fixed

- The Codex host test expects Codex 0.171+ to refuse a `NOT_AVAILABLE` plugin.

## [0.1.1] - 2026-11-14

### Fixed

- `mb init` warns when the git remote `origin` still points at the base, so a push cannot publish a derived marketplace to the base repository.

## [0.1.0] - 2026-11-14

### Added (documentation)

- `docs/base/migrating.md`: moving an existing marketplace onto the base (artifact mapping, config layer mapping, merge recipes, known gaps with workarounds).

### Changed (documentation)

- Docs: local-clone installs, `claude -p` prompt-before-`--allowedTools` ordering, `./mb config set`, team files and policy preview in policy.md, `config.defaults.json` shape, `blocked: true` overriding `ok`, adopting or dropping examples.

### Added

- `mb` CLI (Node.js 20+, zero dependencies): `init`, `new`, `gen`, `check`, `test`, `try`, `eval`, `bump`, `adopt`, `export`, `base-update`, `config resolve`, `policy emit`, `github setup`.
- One plugin tree that installs in Claude Code and Codex, generated from `plugin.src.json`; plain skills-folder export.
- Layered configuration (skill defaults, org, team, project, user, project-local) with a reference resolver, 58 conformance vectors, and a verified fallback for machines without a JavaScript runtime.
- Host policy emission for Claude Code managed settings and Codex `requirements.toml` (unverified shape).
- Native eval cases run on both hosts.
- GitHub workflows for checks, evals, releases and scheduled base updates; try-and-degrade branch protection setup for free and paid plans.
- Four example plugins: `commit-message`, `changelog-entry`, `meeting-notes`, `code-review`.
- OpenSpec requirements for every base capability in `openspec/specs/mb-*/`.

### Migration

None (first release).
