# STA website: shared header and footer

The header (menu) and footer for every page of the new Scale Through Automation site on GHL.
Change them here once and every page follows.

| File | What it is |
|---|---|
| `sta-chrome.css` | Styles for the header and footer, taken from the final Home page design |
| `sta-chrome.js` | Draws the header and footer into each page, and runs the menu (Industries dropdown, phone menu, header that stays on top while scrolling) |

## How a page uses it

Each page's GHL Custom Code element has these lines:

```html
<!-- near the top, after the Google Fonts link -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/PAMUX/sta-website-shared@main/sta-chrome.css">

<!-- where the header goes -->
<div class="sta-root sta-chrome sta-header" data-sta-chrome="header" data-sta-auto="off"></div>
<script src="https://cdn.jsdelivr.net/gh/PAMUX/sta-website-shared@main/sta-chrome.js"></script>

<!-- where the footer goes, at the very end -->
<div class="sta-root sta-chrome sta-grey sta-footer" data-sta-chrome="footer" data-sta-auto="off"></div>
```

## Changing the menu or footer

1. Edit the `HEADER` or `FOOTER` markup in `sta-chrome.js` (or the styles in `sta-chrome.css`) and commit to `main`.
2. jsDelivr caches files, so clear its copy by opening these two links once:
   - https://purge.jsdelivr.net/gh/PAMUX/sta-website-shared@main/sta-chrome.js
   - https://purge.jsdelivr.net/gh/PAMUX/sta-website-shared@main/sta-chrome.css
3. Reload a page and check it. No GHL page needs editing.

The repo is public because jsDelivr only serves public repos. Everything in it is already visible on the live site.
