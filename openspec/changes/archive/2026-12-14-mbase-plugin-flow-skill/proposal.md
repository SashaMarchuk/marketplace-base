## Why

Some plugins let users save named setups ("flows") and need a short, documented way to store and manage them. Some skills must also keep working when no JavaScript runtime exists, and would rather run on their shipped defaults than generate a merger.

## What Changes

- `plugin.src.json` accepts `config.noRuntime` (`"fallback"`, the default, or `"defaults"`). With `"defaults"`, step 2 of the generated Configuration block says to use the shipped defaults and say so when the resolver cannot run, instead of the FALLBACK.md merger tiers. Exits 2, 3, 4 and 5 are unchanged, so a policy block still stops. `mb gen` refuses the key on a plugin that is not configurable.
- Docs only: the optional `<p>-flow` skill convention, the "Named entries" recipe in `docs/base/config.md` (one-element arrays, whole-entry writes, no indexed pointers while base issue #28 is open, refuse a name another layer holds), and a note that a skill cannot ship a file for one host only (use `references/hosts/<host>.md`, read on demand).
