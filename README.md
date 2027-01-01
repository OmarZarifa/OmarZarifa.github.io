# Omar Zarifa — Portfolio

Personal portfolio website built with React, Vite, and Tailwind CSS. It brings together my software development work (Kotlin, React, .NET, Python, Docker, Linux) and my background in municipal healthcare IT and alarm systems (`Lunds kommun`).

## Stack

- **React 18** + **Vite 6**
- **Tailwind CSS v4**
- **Lucide React** for icons
- Static build deployed directly via **GitHub Pages**

No backend, database, or paid services.

## Local Development

```bash
npm install
npm run dev
```

To test the production build locally:

```bash
npm run build
npm run preview
```

## Editing Content

All personal information lives in a single file:

- [`src/data/portfolioData.js`](src/data/portfolioData.js) — name, intro, experience, education, languages, skills, projects, hobbies, and contact links.

Project preview images are stored in `public/projects/` (`16:9` aspect ratio works best).

## Deploying to GitHub Pages

This project is configured for a GitHub user site repository named **`OmarZarifa.github.io`** (`base: '/'` in `vite.config.js`).

1. Create a public GitHub repository named `OmarZarifa.github.io`.
2. Push this project to the `main` branch:
   ```bash
   git remote add origin https://github.com/OmarZarifa/OmarZarifa.github.io.git
   git push -u origin main
   ```
3. In the repository on GitHub, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **GitHub Actions**.
5. The workflow in `.github/workflows/deploy.yml` builds and publishes the site automatically on every push to `main`.

Your live URL will be: `https://omarzarifa.github.io/`

> **Tip:** If you ever host this under a different repository name (e.g. `portfolio`), change `base: '/'` in `vite.config.js` to `base: '/portfolio/'` and update the image paths in `src/data/portfolioData.js` if needed.
