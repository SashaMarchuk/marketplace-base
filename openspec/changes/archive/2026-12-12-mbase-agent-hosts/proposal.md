## Why

The base installs in Claude Code and Codex only. Other agents (Antigravity, Gemini CLI, Pi, Copilot CLI, OpenCode, Cursor and more) read the same Agent Skills folders, but some need their own small manifest before they install a plugin or a whole marketplace. A marketplace made from the base should install in any agent from the same source.

## What Changes

- `mb gen` also writes `gemini-extension.json` and `.antigravity-plugin/plugin.json` per plugin, from the same `plugin.src.json`.
- `mb gen` writes a root `package.json` that makes the marketplace a Pi package. It never overwrites a `package.json` it did not write.
- `marketplace.config.json` gets an optional `hosts` switch (`antigravity`, `gemini`, `pi`), on by default. A host switched off loses its generated files.
- README and catalog install text covers every host: native commands where a host has them, `npx skills add` for any other Agent Skills reader.

## Non-goals

- No Cursor (`.cursor-plugin/`) or OpenCode plugin files: Cursor and OpenCode read `.agents/skills`, and their plugin formats could not be run here.
- Commands, hooks and agents are not converted between hosts; only skills travel everywhere.
