# Host facts

What marketplace-base relies on in each host, and how sure we are. Tags:

- **[V]** verified by running it locally (date and version given);
- **[D]** taken from the host's documentation, not run;
- **[U]** unverified; marked in the tool output where it matters.

Re-check these when a host changes. If a fact stops holding, `mb` switches to the fallback named in the table; it never silently changes behaviour.

## Claude Code (verified 2026-11-14, Claude Code 2.1.325)

| Fact | Tag |
|---|---|
| `claude -p --plugin-dir <dir>` loads a plugin and fires its skill; `claude plugin validate` accepts a repo with root `.claude-plugin/marketplace.json` and `<plugin>/.claude-plugin/plugin.json` | [V] |
| `claude plugin marketplace add <owner>/<repo>` then `claude plugin install <p>@<mkt>` installs from GitHub | [D] |
| `claude plugin marketplace add <local dir>` installs from a clone; plugins of a local-directory marketplace are read in place from that directory, so editing or deleting the clone changes the install | [V] |
| The generated manifest and marketplace shapes, including a `+mb.<hash>` version suffix, pass `claude plugin validate --strict` (it needs a marketplace description); no login needed with an empty `CLAUDE_CONFIG_DIR` | [V] |
| The model sees the skill's absolute directory, so `<skill-dir>/...` paths and `sh <skill-dir>/scripts/x` work without `${CLAUDE_PLUGIN_ROOT}` | [V] |
| Plugins are copied to a per-version cache: only files inside the plugin directory exist at runtime | [V] |
| `claude plugin eval` runs `evals/<case>/prompt.md` + `graders/*.md`; with a no-plugin baseline arm, `tool_used: Skill` is not scored, so `mb` uses `--ablation none` | [V] |
| A changed `+mb.<hash>` suffix alone makes Claude Code fetch the new version | [U] re-checked before each release; fallback: `mb check` then requires a version bump when `_mb/` changes |
| Managed settings drop-ins in `managed-settings.d/` merge after `managed-settings.json`; only one managed source applies unless `managedSourcesBehavior: "merge"` | [D] |
| A headless `claude -p` run needs an allow rule such as `Bash(node:*)` for the resolver call | [D] |

## Codex (verified 2026-11-14, Codex CLI 0.164.0; rechecked 2026-12-12 on 0.171.0)

| Fact | Tag |
|---|---|
| `codex plugin marketplace add <local dir>` reads root `.agents/plugins/marketplace.json`; `codex plugin add <p>@<mkt>` installs; `codex exec` fires the skill | [V] |
| `codex plugin marketplace add <owner>/<repo>` (a GitHub marketplace) | [D] |
| Plugin manifest keys `name`, `version`, `description`, `author`, `keywords`, `license` are accepted; a `+mb.<hash>` version is cached as its own version directory | [V] |
| `codex plugin marketplace upgrade` refreshes Git marketplaces only; local-directory marketplaces are read live | [V] |
| After an upgrade, `codex plugin add <p>@<mkt>` again installs the new version | [U] |
| `codex plugin add` refuses a plugin whose marketplace policy is `installation: NOT_AVAILABLE` ("not available for install"); 0.164.0 did not | [V] 0.171.0 |
| The model sees the skill's absolute path; Codex reads SKILL.md with a shell command | [V] |
| `codex exec --json` emits JSONL events (`thread.started`, `turn.started`, `item.started`/`item.completed` with `agent_message` or `command_execution`, `turn.completed`); the first stdout line may be non-JSON | [V] |
| `CODEX_HOME=<temp dir>` isolates installs from the real `~/.codex` | [V] |
| In `-s workspace-write`, reading `~/.config/<mkt>/` works; writes outside the workspace and the temp dirs (`/tmp`, `$TMPDIR`) are denied, so writing `~/.config` or `~/.local/share` fails | [V] |
| User skills folder is `~/.agents/skills` | [D] |
| Codex follows ordering and read-only instructions in skill text less strictly than Claude Code: in 2 of 5 runs of a configurable skill a workspace search ran before the resolver call that the skill says must come first, and in 1 run it edited the file when a read-only skill was asked to "add" an entry. Write skills so an extra early read does no harm, and say plainly which requests may change files | [V] |
| `requirements.toml` `[marketplaces]` with `restrict_to_allowed_sources` and `allowed_sources` restricts plugin sources | [U] emitted with an UNVERIFIED header |

## GitHub (checked 2026-11-14)

| Fact | Tag |
|---|---|
| The plan field of `gh api user` is null for normal tokens, so `mb` never detects the plan | [V] |
| Rulesets and branch protection are unavailable on private repos under GitHub Free; `mb github setup` degrades on HTTP 403/404/422 | [D] |
| Events created with `GITHUB_TOKEN` do not start `pull_request` workflows | [D] |

## Runtimes

| Fact | Tag |
|---|---|
| `mb` and its test suite run on Node.js 20 and 22 (macOS) | [V] |
| `resolve.mjs` runs unchanged on Node.js 20, 22 and bun | [U] checked in base CI; fallback: bun is dropped from the config block |
| Node.js is not guaranteed next to the Claude Code native binary; macOS ships a `python3` stub that may not run a script | [D] (that is why the fallback tiers exist) |

## Hosts beyond Claude Code and Codex (verified 2026-12-12)

`mb gen` writes a small manifest for three of them. Each is on by default; turn one off with `"hosts": { "<host>": false }` in `marketplace.config.json` and `./mb gen` deletes its files. All runs below used a temporary `HOME` (and the host's own config variable), never the real one.

### Antigravity CLI (`agy` 1.5.29)

| Fact | Tag |
|---|---|
| `<plugin>/.antigravity-plugin/plugin.json` with the shared manifest keys passes `agy plugin validate --strict` (only a "no logo" note) | [V] |
| `agy plugin install <local plugin dir>` installs the plugin and its skills, `_mb/` included, to `~/.gemini/config/plugins/<p>` | [V] |
| `agy plugin install https://github.com/<owner>/<repo>/tree/<branch>/<plugin dir>` installs one plugin from GitHub | [V] |
| Without its own manifest, `agy` converts a Claude Code or Gemini plugin on install, but `validate` fails it | [V] |
| `agy plugin validate` rejects the Claude and Codex `marketplace.json` shapes (it wants `source.url`), so there is no `agy` marketplace file | [V] |
| Install: `curl -fsSL https://antigravity.google/cli/install.sh \| bash` (`--dir` picks the folder) | [V] |
| Project skills `.agents/skills/`, user skills `~/.gemini/config/skills/` ([docs](https://antigravity.google/docs/skills)) | [D] |

### Gemini CLI (0.73.0)

| Fact | Tag |
|---|---|
| `<plugin>/gemini-extension.json` (`name`, `version`, `description`) passes `gemini extensions validate`; `gemini extensions install <local plugin dir> --consent` installs it and lists its skills; a `+mb.<hash>` version is accepted | [V] |
| `gemini extensions install <GitHub URL>` takes a repository root only, so a plugin in a subfolder installs from a clone (or with `link`) | [V] |
| `gemini skills install https://github.com/<owner>/<repo> --path <plugin dir>/skills/<s> --consent` installs one skill, `_mb/` included | [V] |
| `GEMINI_CLI_HOME=<dir>` isolates installs | [V] |
| Free and Google AI Pro/Ultra access moved to the Antigravity CLI on 2026-06-18 ([README](https://github.com/google-gemini/gemini-cli)) | [D] |

### Pi (`@earendil-works/pi-coding-agent` 0.74.2)

| Fact | Tag |
|---|---|
| A root `package.json` with `keywords: ["pi-package"]` and `pi.skills: ["./<plugin dir>/skills", ...]` makes the repo one Pi package; `pi install <path>` loads exactly the listed skills (RPC `get_commands`), with no stray `.md` from `_mb/` | [V] |
| `pi install git:github.com/<owner>/<repo>` clones the repo and runs `npm install` when `package.json` exists; the generated one has no dependencies | [D] ([packages.md](https://github.com/earendil-works/pi)) |
| `PI_CODING_AGENT_DIR=<dir>` plus a temporary `HOME` isolates installs | [V] |
| gen writes `package.json` only when it is absent or carries the generated `//` mark; a `package.json` you own is reported by `./mb gen` and CHK-10, never overwritten | [V] (tests) |

### GitHub Copilot CLI (1.0.124)

| Fact | Tag |
|---|---|
| `copilot plugin marketplace add <local clone>` reads `.claude-plugin/marketplace.json`; `copilot plugin install <p>@<mkt>` installs and enables the plugin and its skill. No extra file is needed | [V] |
| `copilot plugin marketplace add <owner>/<repo>` (GitHub) | [D] ([reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-plugin-reference)) |

### OpenCode (1.19.6) and other Agent Skills readers

| Fact | Tag |
|---|---|
| `npx skills add <owner/repo or path> --skill <s>` (`skills` 1.10.1) finds the skills under `plugins/*/skills` and `examples/plugins/*/skills` and copies them, `_mb/` included, into `.agents/skills/` | [V] |
| OpenCode lists a skill in `.agents/skills/` (`opencode debug skill`) | [V] |
| Read `.agents/skills/` (project) and `~/.agents/skills/` (user): Cursor (Agents Window; now documented as Grok Build at docs.grok.com), Amp, Goose, Kiro CLI 3.7.1+, Windsurf/Devin desktop, Qwen Code, Factory Droid, Roo Code | [D] (each tool's docs, checked 2026-12-12) |
| Cline reads `.cline/skills/`, `.clinerules/skills/` and `.claude/skills/`, not `.agents/skills/`: use `./mb export skills .claude/skills` | [D] ([docs](https://docs.cline.bot/customization/skills)) |
| Factory Droid falls back to `.claude-plugin/marketplace.json`; Qwen Code converts a Claude Code marketplace | [D] |
| Cursor plugins (`.cursor-plugin/`) are not generated: not runnable here; Cursor reads the skills | [U] |

Only skills travel to every agent. Commands, hooks, agents and MCP servers differ per host and are not converted; keep them in Claude Code and Codex plugins (CHK-09 marks them host-specific).
