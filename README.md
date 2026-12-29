# Nora's Coffee + Sandwiches: website concept

One-page static site. No build step. Open `index.html`, or publish the repo root with GitHub Pages.

## Settings
- **Offer bar:** set `SHOW_OFFER = true` in `script.js`. The wording is in `index.html`.
- **Hours:** kept in three places: `script.js`, the table and the structured data in `index.html`.

## Photos
There are none yet. No logo or photos were in the repo, and stock photo sites
could not be reached while building. The design uses colour and type, so there
are no Unsplash or Pexels credits to give. To add photos, follow the
`PHOTO SWAP` comments in `index.html`. Keep each file under 250 KB and set
`width` and `height` to the file's real size.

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
delivery, holiday hours and photos. None of these were supplied.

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
