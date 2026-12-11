## MODIFIED Requirements

### Requirement: MB-GEN-011 Pi package manifest
When the Pi host is on, `mb gen` SHALL write a root `package.json` with the `pi-package` keyword, the generated `//` mark and a `pi.skills` entry per included plugin that has skills.

#### Scenario: Pi package lists included plugins only
- **WHEN** `./mb gen` runs on a repo where one example is not included
- **THEN** `package.json` lists the skills folder of every included plugin and not that example (test tools/tests/gen.test.mjs)

#### Scenario: Pi package skips a plugin without skills
- **WHEN** an included plugin has commands but no skills and `./mb gen` runs
- **THEN** `package.json` does not list that plugin (test tools/tests/gen.test.mjs)
