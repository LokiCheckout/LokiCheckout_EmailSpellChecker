# Keep email suggestions advisory

- Date: 2026-12-13
- Status: Accepted

## Context
Domain similarity cannot establish whether a mailbox exists. Blocking a suggestion can prevent a shopper from using a real address.

## Decision
In `view/frontend/templates/script/validator/email.phtml`, leave blank values to required validation and run the optional checker after format validation. Escape translations for JavaScript and insert suggested addresses literally.

## Consequences
Suggestions produce warnings. Missing or failing spell checking does not interrupt validation. Server validation is unchanged. Themes overriding this template should merge these changes.
