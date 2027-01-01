# Omar Zarifa | Portfolio

My personal portfolio website: **[omarzarifa.github.io](https://omarzarifa.github.io/)**

Built with React, Vite, and Tailwind CSS to bring together my software development work (Kotlin, React, Flutter, .NET, Python, Docker, Linux), my *Computers & Security* (2026) publication, and my experience with healthcare IT and alarm systems at Lunds kommun.

---

## Screenshots

![Hero Dark Mode](docs/screenshots/hero-dark.png)

| Projects | Light Mode |
| :---: | :---: |
| ![Projects Section](docs/screenshots/projects-dark.png) | ![Hero Light Mode](docs/screenshots/light-mode.png) |

<p align="center">
  <img src="docs/screenshots/mobile-view.png" alt="Mobile View" width="280" />
</p>

---

## Features

- Dark theme by default with a light mode toggle saved in `localStorage`.
- Responsive layout across desktop, tablet, and mobile with a mobile navigation drawer and scroll progress bar.
- Interactive **My Story** timeline covering my path from nurse assistant and IT representative to Computer Science graduate and software developer.
- Project showcase with category filtering (`All`, `Full-Stack & IoT`, `Mobile`, `Data & ML`).
- Experience, education, languages, and peer-reviewed publication with DOI link.
- Static contact form powered by [FormSubmit](https://formsubmit.co/) with no backend or database required and no email address displayed on the page.
- Lightweight HTML5 Canvas sparkle effect for both mouse and touch screens (disabled when `prefers-reduced-motion` is enabled).
- All personal content is kept in a single file so updates stay simple.

## Tech Stack

- React 18
- Vite 6
- Tailwind CSS v4
- Lucide React
- GitHub Actions & GitHub Pages

## Local Setup

```bash
npm install
npm run dev
```

To build and preview the production bundle locally:

```bash
npm run build
npm run preview
```

## Updating Content

- **`src/data/portfolioData.js`**: intro, experience, education, publication, skills, projects, hobbies, story chapters, and contact form endpoint.
- **`public/omar-portrait.jpg`**: hero portrait photo.
- **`public/projects/`**: project preview images (`16:9`).
- **`public/story/`**: images for the My Story chapters (`4:3`).

## Deployment

Pushes to `main` automatically build and deploy to GitHub Pages via `.github/workflows/deploy.yml`, serving the site at `https://omarzarifa.github.io/`.

If you ever host this under a project repository instead of `USERNAME.github.io`, update `base` in `vite.config.js` to `'/REPO_NAME/'`.
