---
name: research-product
description: Research an architectural building product and draft its page, or update existing product pages after the research parameters or template change. Use when asked to research, draft, add, refresh or update product pages.
---

# Research a product

The settings live in `docs/research-parameters.md`, not here. This file only describes the steps.

## Research one product

Input: a product name, such as "curtain wall".

1. Read `docs/main-functions.md`, `docs/product-template.md` and `docs/research-parameters.md`. They take priority over this file.
2. Search the web for everything the parameters ask for, following their scope, supplier and source rules.
3. Write `products/<product-name>.md`, following the template exactly.
4. Write `research/<product-name>.md` with:
   - a line reading `**Parameters version:** N`, using the current version number
   - the status (draft until a person has reviewed it) and the region covered
   - a source link for each claim, and a list of anything not sourced
5. Never invent facts, figures, suppliers or sources.

## Update all products

Use this after the parameters change.

1. Read the current version in `docs/research-parameters.md`. If the parameters changed but the version did not, raise it by 1.
2. Compare it with the `**Parameters version:**` line in every `research/*.md` file. A product is out of date if its version is older, or if it has no version line or no research file.
3. List the out-of-date products for the user.
4. Redo each one using the steps above. Keep edits made by a person unless they conflict with the new parameters, and report any conflict.
5. Change a product's version line only after it has been fully redone.

If only the template changed, reformat every page in `products/` to match. New research is needed only for new sections.
