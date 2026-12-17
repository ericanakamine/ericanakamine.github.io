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

Section titles that mark a new topic use `.work-rail-title` (20px, weight 500), as in "Selected works". Inside a case study, section titles use `.cs-section-heading` (30px, weight 700), clearly above `.cs-sub-heading` (18px, weight 700).

Every page shares one grid: content is at most `--page-max` (1320px) wide and starts at the same left edge as the nav (`--gutter`).

Images with `data-zoom` open larger on click (`lightbox.js`).

## Design debt

- **Home card covers** now fill the same frame (`object-fit: cover`, anchored top left), so both cards read at the same size. Purpose-made detail crops would still read better.
- **Diagrams and test slides** inside the images (mapping, atomic research, handoff) still use their own fonts and colors. They need re-exporting from the source files with the site's type and palette.
