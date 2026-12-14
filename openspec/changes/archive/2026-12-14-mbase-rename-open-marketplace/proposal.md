## Why

The owner calls the project "Open Marketplace", next to its sibling "Open Home" (renamed from `home-base` on 2026-12-12). The repo is renamed from `marketplace-base` to `open-marketplace` the same way.

## What Changes

- Every text that names the base says `open-marketplace`; the base's own marketplace is named `open-marketplace` (display name "Open Marketplace").
- `mb init` treats both names as the base: it refuses either as `--name`, accepts a fresh copy of an older tag, and warns when `origin` points at the base through the old URL.
- README and CHANGELOG carry a moved note. The tool `mb`, `.mb-lock.json` and `.mb/` keep their names. GitHub redirects the old URL, so derived marketplaces need no change.
