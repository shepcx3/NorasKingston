# Nora's Coffee + Sandwiches: website concept

One-page static site. No build step. Open `index.html`, or publish the repo root with GitHub Pages.

## Settings
- **Offer bar:** set `SHOW_OFFER = true` in `script.js`. The wording is in `index.html`.
- **Hours:** kept in three places: `script.js`, the table and the structured data in `index.html`.

## Photos
Both are stand-ins supplied for this concept, not Nora's food:

| File | Used in | Source and photographer |
|---|---|---|
| `images/hero.webp` (500 x 750) | Hero | Not recorded. Confirm before publishing. |
| `images/french-toast.webp` (563 x 750) | French toast section | Not recorded. Confirm before publishing. |

The French toast shown is sliced bread, without the cream filling, whipped cream
or pecans. Replace it with Nora's own croissant French toast. Both files are
small and look soft on large or high-density screens; use originals at least
1400 px wide, kept under 250 KB.

`images/share.png` (link preview) was made for this concept from type and colour.

Fonts are Bricolage Grotesque and DM Sans, served from `fonts/` (SIL Open Font License).

## Confirm with the owner
- [ ] Weekend hours. One listing says Wednesday to Sunday only; this site says daily.
- [ ] Holiday hours. The "open now" line does not know about holidays.
- [ ] Full menu and prices.
- [ ] Unit number (103).
- [ ] The Days on Front line, and how they want Nora mentioned.
- [ ] Their own photos and logo.
- [ ] Whether they are taking part in Kingstonlicious in February 2027, before showing the offer bar publicly.

## Left off the page
Prices, reviews, ratings, staff, parking, dietary and allergen information,
delivery, holiday hours and Nora's own photos. None of these were supplied.

## Go live
1. Remove the `noindex` meta tag in `index.html`.
2. In `robots.txt`, change `Disallow: /` to `Allow: /`.
3. Delete the "Website concept" line in the footer.
4. Set the real web address: make `og:image` a full `https://` address (link
   previews may not show the image until then), and add `<link rel="canonical">`,
   `og:url` and `"url"` in the structured data.

Note: crawlers only read `robots.txt` at the top of a domain. On a
`username.github.io/repo/` address it is ignored, and the `noindex` tag is what
keeps the demo out of search results.
