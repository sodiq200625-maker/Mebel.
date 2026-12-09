# MEBEL project

## Project structure

- `index.html` — page shell, CDN dependencies, and ordered script loading.
- `css/mebel.css` — custom styles, theme variables, animations, and accessibility focus states.
- `js/tailwind-config.js` — Tailwind theme extensions.
- `js/shared.jsx` — shared React context, hooks, reusable layout utilities, and icons.
- `js/data.jsx` — product catalogue, categories, currency settings, room-planner data, and weather helpers.
- `js/app.jsx` — main application component and page-level state/logic.
- `js/components.jsx` — reusable product and page components.
- `js/main.jsx` — application mount point.

## Run

Open `index.html` in a browser with an internet connection. The current project uses CDN-hosted React, Babel, and Tailwind, so those dependencies must remain reachable.
