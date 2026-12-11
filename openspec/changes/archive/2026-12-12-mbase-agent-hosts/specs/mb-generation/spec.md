## ADDED Requirements

### Requirement: MB-GEN-010 Extra host manifests
When a host is on, `mb gen` SHALL write `<plugin>/gemini-extension.json` with the name, version and description of the shared manifest, and `<plugin>/.antigravity-plugin/plugin.json` equal to the shared manifest.

#### Scenario: Gemini and Antigravity manifests mirror the shared manifest
- **WHEN** `./mb gen` runs with the default hosts
- **THEN** every plugin has both manifests and they match its Claude manifest (test tools/tests/gen.test.mjs)

### Requirement: MB-GEN-011 Pi package manifest
When the Pi host is on, `mb gen` SHALL write a root `package.json` with the `pi-package` keyword, the generated `//` mark and a `pi.skills` entry per included plugin.

#### Scenario: Pi package lists included plugins only
- **WHEN** `./mb gen` runs on a repo where one example is not included
- **THEN** `package.json` lists the skills folder of every included plugin and not that example (test tools/tests/gen.test.mjs)

### Requirement: MB-GEN-012 Foreign package.json is not overwritten
`mb gen` SHALL NOT overwrite a `package.json` that lacks the generated `//` mark; gen and CHK-10 SHALL report it with a fix hint instead.

#### Scenario: A user-owned package.json survives gen
- **WHEN** the repo has its own `package.json` and `./mb gen` runs
- **THEN** the file is unchanged, gen exits 1 and CHK-10 names `package.json` (test tools/tests/gen.test.mjs)

### Requirement: MB-GEN-013 Host switch
`marketplace.config.json` `hosts.<host>: false` SHALL stop generation for that host and make `mb gen` delete the files it generated for it, and the install text SHALL omit that host.

#### Scenario: Switching hosts off removes their files
- **WHEN** `hosts` sets antigravity, gemini and pi to false and `./mb gen` runs
- **THEN** their manifests and the generated `package.json` are deleted and README shows no install line for them (test tools/tests/gen.test.mjs)
