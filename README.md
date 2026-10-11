# Scratched

A note-taking app that allows you to quickly jot down your thoughts and ideas.

## Getting started

```sh
npm install
npm run dev
```

## Scripts

| Script              | Description                                  |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Start the app with hot reload                |
| `npm run build`     | Typecheck and build to `out/`                |
| `npm run preview`   | Run the production build                     |
| `npm run typecheck` | Typecheck main/preload and renderer          |

## Structure

- `src/main/` — main process (window creation, app lifecycle)
- `src/preload/` — bridge exposing a typed `window.api` to the renderer
- `src/renderer/` — React UI (`src/renderer/src/App.tsx` is the entry component)
