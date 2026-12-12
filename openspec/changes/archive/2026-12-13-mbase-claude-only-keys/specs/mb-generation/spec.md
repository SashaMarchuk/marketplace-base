## MODIFIED Requirements

### Requirement: MB-GEN-002 Claude plugin manifest
`mb gen` SHALL write `<plugin>/.claude-plugin/plugin.json` with the keys author, description, homepage, keywords, license, name, repository and version, plus the Claude Code keys displayName and dependencies, omitting optional fields that the source lacks.

#### Scenario: Claude manifest shape
- **WHEN** `./mb gen` runs on a plugin with all optional fields
- **THEN** the Claude manifest matches the golden file and passes `claude plugin validate --strict` (test tools/tests/gen.test.mjs)

#### Scenario: Claude-only keys
- **WHEN** a plugin source sets displayName and dependencies and `./mb gen` runs
- **THEN** only the Claude manifest carries them (test tools/tests/gen.test.mjs)

### Requirement: MB-GEN-003 Codex plugin manifest
`mb gen` SHALL write `<plugin>/.codex-plugin/plugin.json` with the same key set as the Claude manifest, without the Claude Code keys displayName and dependencies, and SHALL NOT emit `interface` or `skills`.

#### Scenario: Codex manifest shape
- **WHEN** `./mb gen` runs on a plugin
- **THEN** the Codex manifest has the Claude key set and no `interface` or `skills` key (test tools/tests/gen.test.mjs)
