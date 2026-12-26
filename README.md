# For Milley

## Publish on GitHub Pages (works from a phone browser)
Easiest: use the single file (`upload-this/index.html`).
1. github.com > New repository (e.g. `for-milley`), Public, Create.
2. Tap "uploading an existing file", choose that `index.html`, Commit changes.
3. Settings > Pages > Source: "Deploy from a branch", Branch: `main`, `/ (root)`, Save.
4. Wait 1-2 minutes. Your link: https://isitgee.github.io/for-milley/

From a laptop you can upload the whole project folder instead (same steps).

A free Pages site is PUBLIC: anyone with the link (or browsing your repo) can see the photos.

## Change things
- Words: `index.html` (each screen has a comment).
- Photos: replace files in `assets/images/`, keeping the same names:
  polaroid-1,2 (square) | strip-1..4 (square) | memory-1..6 (square) | memory-bg | stamp-1,2 (4:5) | finale (portrait)
- Song: the official lyric video plays from YouTube. To use your own legally
  obtained file, put it at `assets/audio/wewe.mp3` and in `script.js` set
  `const SONG_FILE = 'assets/audio/wewe.mp3';`
  (With the single-file version, do the same inside index.html and upload wewe.mp3
  into an `assets/audio/` folder in the repo.)

Fonts are open-licensed (licences in `assets/fonts/`). Artwork was drawn for this site.
