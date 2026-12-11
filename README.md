# home

Personal reference site, built by GitHub Pages with Jekyll.

## Adding a page

Create a new `.html` file in the main folder. Start it with this header, then write only the page content (no `<html>`, `<head>`, menu or styles; those come from the shared layout):

```
---
title: Page Title
order: 8
---
<section>
    <h2>Something</h2>
    <p>Content here.</p>
</section>
```

The page appears in every menu automatically.

Optional header lines:

- `menu: Short Name` shorter label for the menu button
- `heading: Big Heading` page heading if it should differ from the title
- `intro: One line summary` grey line under the heading
- `order: 3` position in the menu (pages without it go last, A to Z)
- `menu: false` keep the page out of the menu

Shared styling lives in `assets/site.css`, the shared page frame in `_layouts/default.html`.
