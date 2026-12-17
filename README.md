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

Section titles that mark a new topic use `.work-rail-title` (20px, weight 500), as in "Selected works". Case study section titles (`.cs-section-heading`) use the same style; subtitles (`.cs-sub-heading`) are 16px, weight 600.

Large titles (home hero, contact block, About and case study titles) share one display style in the "Display title" block: weight 600, line-height 1.04, letter-spacing -0.035em, with an `<em>` in Instrument Serif italic as the accent. Each title only sets its size.

Every page shares one grid: content is at most `--page-max` (1320px) wide and starts at the same left edge as the nav (`--gutter`).

Case study images with `data-zoom` open larger on click (`lightbox.js`).

## Design debt

- **Home card covers** now fill the same frame (`object-fit: cover`, anchored top left), so both cards show the screen at the same size. Purpose-made detail crops would still read better.
- **Image content** (the Listing before/after layers, diagrams and test slides) is unchanged; those changes need re-exporting from Figma.
