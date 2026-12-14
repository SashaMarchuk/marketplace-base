# open-marketplace

> Formerly `marketplace-base`. The repo was renamed to `open-marketplace` on 2026-12-14 (release 0.5.0). Old links, clones and `git fetch` on the old URL redirect here, so a derived marketplace keeps working. To use the new name in a derived marketplace, set `base.url` in `marketplace.config.json` to the open-marketplace URL; the next `./mb base-update` records it in `.mb-lock.json`.

A base repo for building your own **agent-skill marketplace** that works in **any coding agent**: Claude Code, Codex, Copilot CLI, Antigravity, Gemini CLI, Pi, OpenCode, Cursor and every other agent that reads [Agent Skills](https://agentskills.io).

- **Skills are the product.** You write `SKILL.md` files ([Agent Skills](https://agentskills.io) format). The `mb` tool generates every host manifest and marketplace file and checks it for drift.
- **One repo, every agent.** The same plugin tree installs in Claude Code and Codex (tested on both), and in Copilot CLI, Antigravity, Gemini CLI and Pi through manifests `mb` generates. Any other agent that reads `.agents/skills` gets the skills through `npx skills add`. What is verified where: [hosts.md](docs/base/hosts.md).
- **Layered config.** Org, team, project and personal settings merge in a fixed, tested order, with policy that fails closed.
- **Derive and keep updating.** Create your own marketplace from this base, then pull later base releases with `./mb base-update`. Your files are never merged over.
- **Zero dependencies.** `mb` needs only Node.js 20 or later and git.

## Quickstart (60 seconds)

Install a plugin from this marketplace:

<!-- mb:install:begin -->
**Claude Code**

```sh
claude plugin marketplace add SashaMarchuk/open-marketplace
claude plugin install changelog-entry@open-marketplace
```

**Codex**

```sh
codex plugin marketplace add SashaMarchuk/open-marketplace
codex plugin add changelog-entry@open-marketplace
```

**GitHub Copilot CLI (reads the Claude Code marketplace)**

```sh
copilot plugin marketplace add SashaMarchuk/open-marketplace
copilot plugin install changelog-entry@open-marketplace
```

**Antigravity**

```sh
agy plugin install https://github.com/SashaMarchuk/open-marketplace/tree/main/examples/plugins/changelog-entry
```

**Gemini CLI**

```sh
gemini skills install https://github.com/SashaMarchuk/open-marketplace --path examples/plugins/changelog-entry/skills/changelog-entry
# or, from a clone, the whole plugin as an extension: gemini extensions install ./examples/plugins/changelog-entry
```

**Pi (every skill of the marketplace)**

```sh
pi install git:github.com/SashaMarchuk/open-marketplace
```

**Any other agent that reads Agent Skills (OpenCode, Cursor, Amp, Goose, ...)**

```sh
npx skills add SashaMarchuk/open-marketplace --skill changelog-entry
# or, from a clone: ./mb export skills ~/.agents/skills   (~/.claude/skills for Claude Code)
```
<!-- mb:install:end -->

Then ask your agent something like "add a changelog entry for this fix". See [USAGE.md](USAGE.md) for updating, configuration and uninstalling.

## What's in the catalog

<!-- mb:catalog:begin -->
| Plugin | Skills | Description | Configurable | Host | Org policy |
|---|---|---|---|---|---|
| [changelog-entry](docs/catalog.md#changelog-entry) | `changelog-entry` | Write one Keep a Changelog entry under the right heading. | no | - | - |
| [code-review](docs/catalog.md#code-review) | `code-review-checklist` | Review a diff against a configurable, policy-lockable checklist. | yes | - | - |
| [commit-message](docs/catalog.md#commit-message) | `commit-message` | Draft a Conventional Commits message from a described or staged change. | no | - | - |
| [meeting-notes](docs/catalog.md#meeting-notes) | `meeting-notes-template` | Turn raw meeting notes into a structured template with configurable sections, language and date format. | yes | - | - |
<!-- mb:catalog:end -->

## Make your own marketplace

1. Click **Use this template** on GitHub (or `gh repo create acme-skills --template SashaMarchuk/open-marketplace`, or `git clone`). After `git clone`, run `git remote rename origin base` and add your own repo as `origin`; otherwise `origin` still points at the base (see [derive-update.md](docs/base/derive-update.md#1-create-your-repo)).
2. In your new repo, run:

   ```sh
   ./mb init --name acme-skills --display "Acme Skills" --owner "Acme" --repo acme/acme-skills
   ```

3. Add a skill and check it:

   ```sh
   ./mb new skill release-notes/draft "Draft release notes from merged changes. Use when preparing a release."
   ./mb check
   ```

4. Commit and push. Later, pull base improvements with `./mb base-update`.

`init` keeps the examples by default (`--examples none` removes them). Examples stay under `examples/plugins/`, which `./mb base-update` overwrites: run `./mb adopt <p>` **before** you edit one (it moves it to `plugins/<p>`, which is yours). To drop an example, adopt it and delete `plugins/<p>`, or remove it from `includeExamples` in `marketplace.config.json` and delete its folder. Details: [docs/base/derive-update.md](docs/base/derive-update.md).

Moving an existing marketplace onto the base? See [docs/base/migrating.md](docs/base/migrating.md).

## Learn more

| You want to | Read |
|---|---|
| Install and use skills, set preferences | [USAGE.md](USAGE.md) |
| Add a skill in under 10 minutes | [CONTRIBUTING.md](CONTRIBUTING.md) |
| Understand plugin and skill anatomy | [docs/base/authoring.md](docs/base/authoring.md) |
| Configure org, team and personal settings | [docs/base/config.md](docs/base/config.md) |
| Push policy to managed machines | [docs/base/policy.md](docs/base/policy.md) |
| Test skills on both hosts | [docs/base/evals.md](docs/base/evals.md) |
| Derive a marketplace and pull updates | [docs/base/derive-update.md](docs/base/derive-update.md) |
| Move an existing marketplace onto the base | [docs/base/migrating.md](docs/base/migrating.md) |
| Set up GitHub on a free or paid plan | [docs/base/github.md](docs/base/github.md) |
| Check what each agent is verified to support, or turn a host off | [docs/base/hosts.md](docs/base/hosts.md) |
| See every `mb check` rule | [docs/base/rules.md](docs/base/rules.md) |
| Report a vulnerability | [SECURITY.md](SECURITY.md) |
| Work in this repo as an AI agent | [AGENTS.md](AGENTS.md) |

Requirements live in [openspec/specs](openspec/specs) (OpenSpec format). The `mb` CLI never needs OpenSpec at runtime.

## License

[MIT](LICENSE)
