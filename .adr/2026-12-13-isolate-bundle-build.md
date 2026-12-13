# Separate the checkout bundle from its build tools

- Date: 2026-12-13
- Status: Accepted

## Context
The storefront needs the compiled spell checker but not the npm build tree.

## Decision
Keep all npm inputs as development dependencies. Install from the lockfile without lifecycle scripts and exclude `view/source` from Composer archives.

## Consequences
Rebuild from a source checkout with `bash view/source/build.sh`. The storefront continues to load `view/frontend/web/js/email-spell-checker.min.js`.
