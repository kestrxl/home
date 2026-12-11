# Jody's Corner

Personal reference site, built by GitHub Pages with Jekyll. No build step on your side: push, and GitHub rebuilds the site.

## Adding a page

Create a new `.html` file in the main folder. Start it with a short header, then write only the page content (no `<html>`, `<head>`, menu or styles; those come from the shared layout):

```
---
title: Page Title
group: Computers
intro: One line about what's on this page.
order: 14
---
<section>
    <h2>Something</h2>
    <ul>
        <li><a href="https://example.com">A tool</a></li>
    </ul>
</section>
```

The page then appears automatically in the sidebar, under its group, and as a card on the home page.

### Header options

| Line | What it does |
|---|---|
| `title:` | Page name (required). Used in the menu and browser tab. |
| `group:` | Sidebar heading to list it under. A new group name makes a new heading. |
| `intro:` | Grey summary under the heading and on the home page card. |
| `order:` | Position in the menu. Pages without it go last, A to Z. Current numbers: Computers 10s, Access & Input 20s, Learning 30s, Projects 40s. |
| `menu:` | Shorter label for the menu. `menu: false` hides the page from the menu. |
| `heading:` | Big page heading, if it should differ from the title. |
| `filter: false` | Hide the "Filter this page" box. |

### Building blocks you can copy

- `<div class="grid"> <div class="card">…</div> </div>` boxes side by side (`grid wide` for fewer, wider boxes)
- `<ul class="links">` list with a grey description: `<li><a href="…">Name</a><span class="desc">What it does</span></li>`
- `<ul class="chips">` pill-shaped buttons
- `<details><summary>Title</summary>…</details>` collapsible section
- `<kbd>Ctrl</kbd>` keyboard key
- `<span class="tag">outdated</span>` small label
- Guide image that opens full size: `<a class="viewable" href="media/x.png"><img src="media/x.png" alt="…"></a>`

## My Projects page

Lists your public, non-fork GitHub repositories automatically each time the site rebuilds. Hide one by adding its name to `hide_projects` in `_config.yml`.

## Where things live

- `_config.yml` site name, tagline, footer
- `_layouts/default.html` shared page frame and the automatic menu
- `assets/site.css` all styling (dark theme colours at the top)
- `assets/site.js` mobile menu, filter box, image viewer (no internet calls)
