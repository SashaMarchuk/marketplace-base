## MODIFIED Requirements

### Requirement: MB-GEN-004 Claude marketplace
`mb gen` SHALL write `.claude-plugin/marketplace.json` with `metadata.description`, `name`, `owner` and one `plugins` entry per plugin sorted by name, carrying the plugin's `displayName` when its source sets one, and SHALL NOT copy plugin versions into the entries.

#### Scenario: Claude marketplace lists plugins
- **WHEN** `./mb gen` runs on a repo with two plugins
- **THEN** the Claude marketplace lists both, sorted, without versions (test tools/tests/gen.test.mjs)
