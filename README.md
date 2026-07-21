# Jithendar Das Nethala — Portfolio

A single-page React portfolio, black-aesthetic editorial theme (serif headlines, cream on black, gold accent, numbered sections).

## Structure

```
src/
  components/    One file per section (Header, Hero, About, Skills, Experience, Projects, Education, Contact, Footer, MobileMenu, Eyebrow)
  hooks/         useActiveSection.js — scroll-spy for the nav
  utils/         scrollTo.js — shared smooth-scroll helper
  data.js        All resume content lives here — edit this file to update text
  App.jsx        Composes all sections
  index.css      Global styles / theme tokens (colors, fonts under :root)
  main.jsx       Vite/React entry point
```

## Run locally

```bash
npm install
npm run dev
```

Then open the printed localhost URL. `npm run build` produces a static `dist/` folder you can deploy anywhere (Vercel, Netlify, GitHub Pages).

## Editing content

Everything text-based (name, skills, projects, contact info) lives in `src/data.js` — no need to touch component files to update your details.

To change colors/fonts, edit the `:root` variables at the top of `src/index.css`.
