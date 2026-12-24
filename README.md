# Bistro — a Destesi Design shop template

A short tomato-red cover and the catalogue as a menu: rows with the name, the price and a photo, quick to order from a phone.

Best for: Restaurants, bakeries and prepared food.

This repository is an **overlay**, not a standalone app. Destesi Design lays it
over its shop base (the shell, the section runtime, the checkout and the
vendored Commerce client) when a merchant starts their shop from it, and the
merchant's copy is theirs from that moment. The shop's backend is Destesi
Commerce, which reads its catalog and stock from Destesi Inventory; the page
reaches it only through the same-origin `shop-api/` its host proxies.

```
manifest.json        catalog entry: id, name, description, best_for, backend, es, hero_compact
src/pages.jsx        the pages in code: Home(), Product() — one <Section> literal per block
src/theme.css        the look: --shop-* tokens and rules over the base's shop.css
src/demo.js          the sample shop shown only where no shop is behind the page
src/demo/*.webp      its generated photos
public/assets/*      images the pages or theme.css use as assets/<name>
skills/*.md          guidance the Design agent reads in a project made from this template
```

Run it locally from a Destesi checkout, passing this repository's absolute path:
`make -C apps/design/api template-dev DIR=<absolute path to this repo>`.

The rules a template follows (refused paths, the pages shape, copy that goes
live until edited) are in
[the templates guide](https://github.com/destesi-design-templates/.github/blob/main/TEMPLATES.md)
and are enforced by Design's tests when a new commit is pinned. Nothing merged
here reaches a merchant until Design pins the commit in its `LOCK.json`.
