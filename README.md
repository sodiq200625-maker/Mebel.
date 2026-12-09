# MEBEL

A responsive furniture storefront built with React and JSX.

## Get started

Install dependencies and start the development server:

```sh
npm install
npm run dev
```

Create and preview a production build:

```sh
npm run build
npm run preview
```

The `Deploy MEBEL to GitHub Pages` workflow builds and publishes the site on every push to `main`.

## Project structure

```text
Mebel/
|-- index.html
|-- src/
|   |-- App.jsx
|   |-- main.jsx
|   |-- components/
|   |-- context/
|   |-- data/
|   |-- pages/
|   |-- utils/
|   `-- styles.css
|-- package.json
|-- package-lock.json
|-- postcss.config.js
|-- tailwind.config.js
`-- vite.config.js
```

- `src/App.jsx` connects the storefront state and page navigation.
- `src/components/` contains reusable interface pieces.
- `src/pages/` contains the home, catalog, information, and interactive feature screens.
- `src/data/` stores the product catalog and supporting data.
- `src/context/` shares currency formatting across components.
- `src/utils/` contains reusable helpers.
- `tailwind.config.js` and `postcss.config.js` configure the styling build.

This project uses JavaScript with JSX, not Java. Product photos, fonts, and weather data are loaded from external services, so an internet connection is needed.
