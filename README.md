# Nora's Coffee + Sandwiches: website concept

One-page static site in plain HTML, CSS and JavaScript. No build step, relative
paths, ready for GitHub Pages.

## Settings
- **Offer bar:** set `SHOW_OFFER = true` in `script.js`. The wording is in
  `index.html`. To preview it without editing, add `?offer` to the web address.
- **Hours:** kept in three places: `script.js`, the table and the structured
  data in `index.html`.
- **After editing `styles.css` or `script.js`:** raise the `?v=` number on their
  links in `index.html`, so browsers do not use an old cached copy.

## Photos
All are free stock photos from Pexels, used under the
[Pexels License](https://www.pexels.com/license/). **None shows Nora's own food
or premises.** Each link opens the photo's page, which names the photographer.

| File in `images/` | Used in | Source |
|---|---|---|
| `hero.webp`, `hero-s.webp`, `share.jpg` | Opening screen and link preview | [Pexels 16533156](https://www.pexels.com/photo/16533156/) |
| `prosciutto.webp` | Sandwich picker | [Pexels 6416558](https://www.pexels.com/photo/6416558/) |
| `mortadella.webp` | Sandwich picker | [Pexels 16533148](https://www.pexels.com/photo/16533148/) |
| `salami.webp` | Sandwich picker (salami slices, not a sandwich) | [Pexels 5491277](https://www.pexels.com/photo/5491277/) |
| `caprese.webp` | Sandwich picker | [Pexels 30301906](https://www.pexels.com/photo/30301906/) |
| `drive.webp` | Drive-through | [Pexels 6529921](https://www.pexels.com/photo/6529921/) |
| `patio.webp` | Stay and eat | [Pexels 27110155](https://www.pexels.com/photo/27110155/) |
| `croissant.webp` | Menu | [Pexels 14587649](https://www.pexels.com/photo/14587649/) |
| `donuts.webp` | Menu | [Pexels 34085121](https://www.pexels.com/photo/34085121/) |
| `bagels.webp` | Menu | [Pexels 3957500](https://www.pexels.com/photo/3957500/) |
| `espresso.webp` | Menu | [Pexels 298845](https://www.pexels.com/photo/298845/) |
| `toast.webp`, `toast-s.webp` | French toast (filled croissants, not French toast) | [Pexels 32078488](https://www.pexels.com/photo/32078488/) |

To swap one, follow the comment above it in `index.html`: keep the file name and
size and nothing else needs to change. Keep each file under 250 KB.

Fonts are Bricolage Grotesque and DM Sans, served from `fonts/` (SIL Open Font
License).

## Confirm with the owner
- [ ] Weekend hours. One listing says Wednesday to Sunday only; this site says daily.
- [ ] Holiday hours. The "open now" line does not know about holidays.
- [ ] Full menu and prices. The ordering page's menu could not be read while
      building, so compare the two by eye.
- [ ] Unit number (103).
- [ ] The Days on Front line, and how they want Nora mentioned.
- [ ] Their own photos and logo.
- [ ] Whether they are taking part in Kingstonlicious in February 2027, before
      showing the offer bar publicly.

## Left off the page
Prices, reviews, ratings, staff, parking, a drawn map, dietary and allergen
information, delivery, holiday hours, a logo and Nora's own photos.

## Go live
1. Remove the `noindex` meta tag in `index.html`.
2. In `robots.txt`, change `Disallow: /` to `Allow: /`.
3. Delete the "Website concept" line in the footer.
4. Set the real web address: change `og:image` (it points at the demo address),
   and add `<link rel="canonical">`, `og:url` and `"url"` in the structured data.

Note: crawlers only read `robots.txt` at the top of a domain. On a
`username.github.io/repo/` address it is ignored, and the `noindex` tag is what
keeps the demo out of search results.
