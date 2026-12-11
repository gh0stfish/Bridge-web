# Bridge

A curated streaming site for independent Nigerian films. Films play from the creator's own YouTube channel through an embed, so every play counts as a view for them.

Plain HTML, CSS and JavaScript. There's no build step and nothing to install.

## Run it locally

```bash
python -m http.server 5173
```

Then open http://localhost:5173. Opening `index.html` straight from the file system won't work for videos: YouTube refuses embeds from pages that aren't served over http(s).

## Add a film

Everything lives in [`js/data.js`](js/data.js). The current entries are **made-up sample data**. Replace them with real films once you have permission.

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

## Deploy

Upload the folder to any static host: Netlify, Vercel, Cloudflare Pages or GitHub Pages.
