# Portfolio

No build step. Open `index.html` in a browser, or upload the folder to any static host.

| To change | Edit |
|---|---|
| Any words, project colors, links, photos | `content.js` |
| The circles and the experience section each one opens | `areas` in `content.js` |
| Colors, fonts, sizes, spacing, easing | `styles/tokens.css` |
| Any animation (uses [Motion](https://motion.dev/docs)) | `scripts/motion.js`, starting with `TUNE` |
| The theremin: notes, chords, tone, reverb | top of `scripts/theremin.js` |
| Layout | `styles/site.css` |

The message form needs a delivery address: set `formEndpoint` in `content.js`.

The picture shown when the site is shared is `images/share.png`.

## Hosting

GitHub Pages serves the `main` branch at https://rutaroberts.com. Every push updates it.

The `CNAME` file holds the domain, so keep it. If the domain changes, also change the two addresses near the top of `index.html` (`og:url` and `og:image`).
