# scratched

A minimal Electron app.

## Getting started

```sh
npm install
npm start
```

## Structure

- `src/main.js` — main process (creates the window)
- `src/preload.js` — bridge exposing safe APIs to the renderer
- `src/index.html`, `src/renderer.js`, `src/styles.css` — renderer UI
