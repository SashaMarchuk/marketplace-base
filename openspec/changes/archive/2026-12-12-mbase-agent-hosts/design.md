## Decisions

- **One source, generated manifests.** Every extra manifest is derived from the shared manifest object, as the Claude and Codex ones are. This follows `wshobson/agents` (adapters plus a CI drift check) rather than hand-kept manifests (`obra/superpowers`).
- **Root `package.json` ownership.** A derived repo may already own a `package.json`. gen writes it only when it is absent or carries the generated `//` mark; otherwise gen and CHK-10 report it with a fix hint. This keeps the release non-breaking.
- **Hosts on by default.** Each manifest is a few lines and harmless to hosts that ignore it; a derived repo turns one off in `marketplace.config.json`.
- **Verified locally** (2026-12-12): Antigravity CLI 1.5.29 (`agy plugin validate --strict`, `agy plugin install`), Gemini CLI 0.73.0 (`gemini extensions validate|install`, `gemini skills install --path`), Pi 0.74.2 (`pi install <path>`, RPC `get_commands`), Copilot CLI 1.0.124 (`copilot plugin marketplace add`, `plugin install` from the Claude marketplace), OpenCode 1.19.6 (`opencode debug skill` sees `.agents/skills`), `skills` 1.10.1 (`npx skills add`). See docs/base/hosts.md.
