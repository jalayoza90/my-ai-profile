# Jalay Oza — Personal Portfolio

A responsive single-page portfolio for Jalay Oza, Senior Technical Lead / Architect. Built with Angular, TypeScript and SCSS.

## Features

- Responsive portfolio sections for the introduction, about, skills, experience, projects, education and contact details.
- Dark and light themes, with the selected theme saved in browser storage.
- Mobile navigation with active-section highlighting.
- Filterable skills, expandable experience entries and accessible project detail dialogs.
- Testimonials section linking to client feedback on Upwork.
- Copy email and phone actions with status feedback.
- Downloadable resume, social links and back-to-top navigation.
- Reduced-motion support, semantic structure and visible keyboard focus states.

The site is frontend-only and does not use a backend, database or external APIs.

## Run locally

Use Node.js 22, as specified in `.nvmrc`. With nvm installed, select the project version and install the dependencies:

```bash
nvm use
npm install
npm start
```

Open the local URL printed by Angular, usually `http://localhost:4200`.

The npm scripts select Angular's pure-JavaScript Sass compiler. This avoids a crash from the installed embedded Sass binary on the current macOS environment without changing the Sass dependency versions.

## Useful commands

```bash
npm run build
npm test -- --watch=false
npm run watch
```

## Portfolio assets

- Profile photograph: `public/assets/jalay-oza.jpg`
- Resume PDF: `public/assets/jalay-oza-resume.pdf`

The assets are served from `/assets/` by Angular. Profile and career content is maintained in `src/app/portfolio-data.ts` and the page template.
