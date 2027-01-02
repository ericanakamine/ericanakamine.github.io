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

All pages share `styles.css`. It starts with the base (reset, grid, numbered tag, lightbox), then shared components, then the About and case study pages, then small screens. Don't add a `<style>` block to a page.

- **Grid:** 12 columns (4 up to 800px wide), `--g` gutter, `--m` page margin, content at most `--max` (1320px) wide. Main text starts on column 5; small labels hang on the columns above what they describe. The G key shows the columns.
- **Home opening** (`.sky`): fills the first screen. The name is drawn as SVG outlines in `index.html`; `hero.js` adds the glass, changes the phrases, runs the Pause button and stops the movement while it is off screen. Colours are `--sky`, `--outline` and `--words`. It stands still for visitors who ask for less motion.
- **End of page:** every page closes with the call to action (`#contact`, centred on `--teal`, the one block that leaves the grid), the footer (`.foot`: availability phrase, menu, contact details, Tokyo time, back to top) and the moving name again as a low strip (`.sky.end`), closer up (`--zoom`) and with the same glass as the opening. The footer is repeated in each HTML file, so change all four.
- **Selected works** (`.work`, also "Next case"): index on columns 1 to 3, cards on columns 5 to 12 so they share the text axis, result chips starting on columns 5 and 7.
- **Type:** Host Grotesk on every page. Large titles are regular weight with tight letter-spacing; the phrases in the home opening are bold.
- **Colour:** white page, `--ink` text, `--grey` labels, brand teals `--teal` and `--teal2`, `--tint` behind impact numbers.
- **Corners:** surfaces, photos and image frames are square. Outlined labels (case tag, result chips) use `--r-label` (3px) and product windows use `--r-window` (6px). Only the small status dots are round.
- **Screenshots:** every product screen sits on the same flat ground, `--stage`. Never put a photo behind a screenshot.
- **Portrait:** only on the About page, cropped to 3:4 on columns 1 to 3 (`.face`).
- **Photos on About** (`.photos`): one moving line, full width, no text. Add a photo inside `.photos-row`; `hero.js` repeats the row, and the Pause button stops it.

Each case study opens with three views (before, after, the work in between), then the `CS 01/02` tag above its impact numbers.

`site.js` runs the Tokyo clock, the grid key and the section index. Case study images with `data-zoom` open larger on click (`lightbox.js`).

## Design debt

- **Image content** (the Listing before/after layers, diagrams and test slides) is unchanged; those changes need re-exporting from Figma.
- **Example data:** `nav-cover-example.webp` is `nav-cover.webp` with the company names replaced.
- **Client data:** `listing-mapping.webp`, `nav-before.webp` and `nav-final.webp` show company names or CNPJs. Replace them with anonymised exports.
