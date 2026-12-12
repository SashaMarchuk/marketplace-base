## Why

A marketplace moved onto the base lost two Claude Code manifest keys: `dependencies` (plugins Claude Code installs together) and `displayName`. Existing installs would stop getting a required plugin.

## What Changes

- `plugin.src.json` accepts `displayName` and `dependencies`.
- `mb gen` writes them only into the Claude Code manifest.
- CHK-03 rejects a dependency that is not a plugin of the marketplace.
- CHK-08 skips a line marked `mb-allow-escape: <reason>`, as CHK-20 does with `mb-allow-leak`: path-traversal tests in a migrated plugin hold `../` strings on purpose.
