## MODIFIED Requirements

### Requirement: MB-RUN-001 Config block text
Every configurable SKILL.md SHALL contain the generated `config` marker block with the exact text of the base template, with only the plugin name substituted and no marketplace name. When the plugin source sets `config.noRuntime` to `"defaults"`, step 2 of the template SHALL be the base's defaults variant; no other line SHALL differ.

#### Scenario: Block is generated
- **WHEN** `./mb gen` runs on a configurable plugin
- **THEN** each SKILL.md has exactly one `config` block equal to the template (test tools/tests/gen.test.mjs)

#### Scenario: Defaults variant
- **WHEN** a configurable plugin sets `"config": {"noRuntime": "defaults"}` and `./mb gen` runs
- **THEN** only step 2 of each block changes, and it says to use the shipped defaults and say so instead of following FALLBACK.md (test tools/tests/gen.test.mjs)
