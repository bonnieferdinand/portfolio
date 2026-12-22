# Portfolio

Personal portfolio of Bonnie Ferdinand Akbar, built with Astro, Tailwind CSS and GSAP.

Live at https://bonnieferdinand.com

## Run locally

```sh
npm install
npm run dev
```

The site opens at http://localhost:4321.

## Edit content

- Projects: `src/data/projects.ts` (transparent mockups in `src/assets/devices/`, their icon and shapes in `src/data/stages.ts`)
- Experience, skills, education, awards: `src/data/profile.ts`
- CV: `public/Bonnie-Ferdinand-Akbar-CV.pdf` is printed from `src/pages/cv.astro`. After changing the data files, run `npm run build` and then `npm run cv` (needs Edge or Chrome)
- Link preview images: `public/og.jpg` for the home page (1200 × 630), `public/og/` for projects. After changing a mockup or its shapes, run `npm run og`

## Check types

```sh
npm run check
```

## Deploy

Every push to `main` builds and deploys to GitHub Pages through `.github/workflows/deploy.yml`.
