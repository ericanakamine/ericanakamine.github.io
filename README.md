# emi.nakamine.com.br

Portfolio of Emi Nakamine, senior product designer based in Tokyo.

Static site served by GitHub Pages from the `master` branch, with the custom domain set in `CNAME`. No build step.

## Run locally

```
python3 -m http.server 8080
```

Then open http://localhost:8080/.

## Images

Keep images in `images/` as WebP, named in lowercase with hyphens (for example `nav-final.webp`). Export screenshots at up to 2400px wide and photos at up to 1600px.

## Styles

All pages share `styles.css`. The home page is the source of truth: its styles come first, and the later sections add only what the case study and About pages need. Change tokens and shared components in the first section. Don't add a `<style>` block to a page.

Section titles that mark a new topic use `.work-rail-title` (20px, weight 500), as in "Selected works".

## Design debt

- **Home card covers are too small to read.** `.work-card-shot` uses `padding: 6%` and `object-fit: contain`, so full-page screenshots shrink inside a large grey box. Replace them with cropped detail images (planned).
