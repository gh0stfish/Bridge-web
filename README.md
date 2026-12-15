# Bridge

A curated streaming site for independent films from anywhere. Films play from the creator's own YouTube channel through an embed, so every play counts as a view for them.

Plain HTML, CSS and JavaScript. There's no build step and nothing to install.

## Run it locally

```bash
python -m http.server 5173
```

Then open http://localhost:5173. Opening `index.html` straight from the file system won't work for videos: YouTube refuses embeds from pages that aren't served over http(s).

## Add a film

Everything lives in [`js/data.js`](js/data.js). Every entry is a real YouTube upload. If an owner asks for a film to come off, delete its entry (and the creator if they have no other films) and publish the same day.

1. Add the filmmaker or studio to `creators` (with their YouTube channel link, which powers the Subscribe button).
2. Add the film to `films`. Paste the YouTube link into `youtube` exactly as you copied it.
3. Genres, languages, cast and collections are just text lists. Any new value becomes a new filter, actor page or row automatically.

Before you list a film, check that **embedding is turned on** for that video (YouTube Studio → video → Details → Show more → Allow embedding).

## Files

| File | What it is |
|---|---|
| `index.html` | Page shell: header, footer |
| `css/styles.css` | All styling. Brand colours are the tokens at the top |
| `js/data.js` | The catalogue: films, creators, collections |
| `js/app.js` | Pages, filtering, search, YouTube player |
| `js/config.js` | Contact email, analytics and ad IDs (all blank until you sign up) |
| `js/site.js` | Loads analytics and the home-page ad only when IDs are set |
| `privacy.html`, `terms.html` | Privacy policy and terms of use |
| `404.html` | Sends old or broken links back to the site |
| `sitemap.xml`, `robots.txt`, `site.webmanifest` | Search engine and phone home-screen files |
| `assets/` | Share preview picture and icons |
| `tools/set-domain.py` | Swaps the site address everywhere when you move |

## Deploy

Upload the folder to any static host: Netlify, Vercel, Cloudflare Pages or GitHub Pages. Every link inside the site is relative, so nothing breaks when the folder moves.

## Moving to your own domain

1. Point the domain at the new host and publish this folder there.
2. Run `python3 tools/set-domain.py https://www.yourdomain.com` (use your real address). It updates the address in the page headers, share previews, sitemap, robots.txt and the 404 page.
3. Publish again, then submit `https://www.yourdomain.com/sitemap.xml` in Google Search Console.

## Analytics and ads

Paste IDs into `js/config.js`. Nothing loads while a value is blank.

- `googleAnalyticsId`: a GA4 measurement ID like `G-XXXXXXX`. Or use `cloudflareAnalyticsToken` for Cloudflare Web Analytics, which sets no cookies.
- `adsenseClient` and `adsenseHomeSlot`: your `ca-pub-...` ID and the number of one display ad unit. The ad shows on the home page only.
- In AdSense, keep **Auto ads turned off**, so Google can't place ads on film pages. YouTube's API rules don't allow ads placed on or over the player, or on pages that are mostly YouTube video.
- Once you have a `ca-pub` ID, add an `ads.txt` file at the site's root with the line AdSense gives you.
- Turn on Google's consent message (Privacy & messaging in AdSense) for visitors from Europe and the UK.

The privacy policy already covers Google's ad cookies and analytics. Update its "Last updated" date if you change it.
