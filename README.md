# Yugen — Portfolio

A responsive, frontend-only portfolio built with React, TypeScript, Vite, Motion, and Lucide.

## Development

```sh
npm install
npm run dev
```

## Deploy to Vercel

Import this repository in Vercel. The included `vercel.json` sets the Vite framework, build command, and `dist` output directory. No environment variables are needed. Vercel can also deploy from the CLI with `vercel` and `vercel --prod`.

Gallery titles, local image paths, and experience entries live in `src/data/`. Poster artwork is stored in `public/images/posters/`, and the profile photo is stored in `public/images/`.

## Production build

```sh
npm run build
npm run preview
```

All gallery artwork and the profile photo are served from files in `public/`; the site does not need an image API key or external image CDN. Google Fonts are loaded from Google Fonts, with system fonts as browser fallbacks.
