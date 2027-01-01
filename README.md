# Omar Zarifa | Portfolio

My personal portfolio website: **[omarzarifa.github.io](https://omarzarifa.github.io/)**

Built with React, Vite, and Tailwind CSS to bring together my software development work (Kotlin, Java, React, Flutter, .NET, Python, Docker, Linux), my *Computers & Security* (2026) publication, and over eight years of experience with healthcare IT and safety alarm systems at Lunds kommun.

---

## Screenshots

![Hero Dark Mode](docs/screenshots/hero-dark.png)

| About & Experience | Projects |
| :---: | :---: |
| ![About Section](docs/screenshots/about-dark.png) | ![Projects Section](docs/screenshots/projects-dark.png) |

| My Story (Healthcare Roots) | My Story (Kristianstad University) |
| :---: | :---: |
| ![My Story Nurse Assistant](docs/screenshots/story-nurse.png) | ![My Story HKR Graduation](docs/screenshots/story-hkr.png) |

| Contact Form | Light Mode |
| :---: | :---: |
| ![Contact Form](docs/screenshots/contact-dark.png) | ![Hero Light Mode](docs/screenshots/light-mode.png) |

<p align="center">
  <img src="docs/screenshots/mobile-view.png" alt="Mobile View" width="280" />
</p>

---

## What is Inside

- **Hero & Portrait**: Short introduction, quick links to GitHub, LinkedIn, and the contact form, and a personal portrait frame.
- **About, Experience & Publication**: Background from Komvux Lund, Lunds kommun (IT and alarm representative), Kristianstad University (180 hp, including 52.5 credits in Java), Lotusmodellen, Sigma Technology Embedded Network, and the 2026 *Computers & Security* paper with DOI link.
- **Skills**: Grouped into languages, frontend and mobile, backend and databases, and systems/DevOps/welfare tech.
- **Projects**: Filterable showcase (`All`, `Full-Stack & IoT`, `Mobile`, `Data & ML`) featuring **LifeHub** (real app screenshots), **HomeSync**, **TryggaCampus**, **Cloud Latency Prediction**, and **HomeLens**.
- **My Story**: Interactive five-chapter timeline walking from nurse assistant and alarm coordinator to Computer Science graduate and software developer, with photos, captions, keyboard arrow navigation, and chapter transitions.
- **Contact Form**: Connected to [Web3Forms](https://web3forms.com/) so messages go directly to my inbox without displaying my email address on the page or running a backend.
- **Dark & Light Themes**: Saved in `localStorage` with no flash on reload.
- **Interactive Sparkle Trail**: Lightweight HTML5 Canvas effect that follows both mouse movement and touch gestures on mobile (disabled automatically when `prefers-reduced-motion` is enabled).

## Tech Stack

- React 18
- Vite 6
- Tailwind CSS v4
- Lucide React
- Web3Forms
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

- **`src/data/portfolioData.js`**: intro, experience, education, publication, skills, projects, hobbies, story chapters, and contact form settings.
- **`public/omar-portrait.jpg`**: hero portrait photo.
- **`public/projects/`**: project preview images (`16:9`).
- **`public/story/`**: chapter photos for the My Story timeline (`4:3`).

## Deployment

Pushes to `main` automatically build and publish to GitHub Pages via `.github/workflows/deploy.yml`, serving the live site at `https://omarzarifa.github.io/`.

If you fork or host this under a project repository instead of `USERNAME.github.io`, change `base` in `vite.config.js` to `'/REPO_NAME/'`.
