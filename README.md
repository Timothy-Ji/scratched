# Scratched

A note-taking app that allows you to quickly jot down your thoughts and ideas.

## Getting started

```sh
npm install
npm run dev
```

## Packages

| Package              | Description                       |
| -------------------- | --------------------------------- |
| `scratched-desktop/` | Electron + React desktop app      |
| `scratched-web/`     | Web app (not started)             |
| `scratched-server/`  | Server (not started)              |

## Scripts

| Script              | Description                                  |
| ------------------- | -------------------------------------------- |
| `npm run dev`       | Start the desktop app with hot reload        |
| `npm run build`     | Typecheck and build every package            |
| `npm run typecheck` | Typecheck every package                      |

Run a script in one package with `npm run <script> -w <package>`, e.g. `npm run preview -w scratched-desktop`.

## Desktop structure

- `scratched-desktop/src/main/` — main process (window creation, app lifecycle)
- `scratched-desktop/src/preload/` — bridge exposing a typed `window.api` to the renderer
- `scratched-desktop/src/renderer/` — React UI (`src/renderer/src/App.tsx` is the entry component)
