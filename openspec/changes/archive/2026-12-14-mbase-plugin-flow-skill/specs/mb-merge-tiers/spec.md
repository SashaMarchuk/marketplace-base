## MODIFIED Requirements

### Requirement: MB-TIER-001 Tier a runtimes and fallback
Tier a SHALL run `resolve.mjs` with node 20 or later, or bun; when neither exists, or the resolver exits with a code outside 0, 2, 3, 4 and 5 or prints no JSON, the skill SHALL follow FALLBACK.md, unless its plugin sets `config.noRuntime` to `"defaults"`: then it SHALL use the shipped defaults and tell the user that saved settings and policy were not read; exit 5 SHALL never trigger the fallback.

#### Scenario: Tier a resolves
- **WHEN** node 20 runs the resolver on a valid fixture
- **THEN** the output has `"tier":"a"` and matches the vector (test tools/tests/vectors.test.mjs)
