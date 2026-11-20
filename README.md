# Muhammad Sabtain Khan — Portfolio

[![CI](https://github.com/Sabtain-Dev/Portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Sabtain-Dev/Portfolio/actions/workflows/ci.yml)
[![License: All Rights Reserved](https://img.shields.io/badge/license-All_Rights_Reserved-red.svg)](./LICENSE)

A responsive, single-page portfolio for Muhammad Sabtain Khan, an AI Engineer and Full-Stack Developer. The site presents his profile, focus areas, skills, services, experience, featured projects, downloadable resume, and contact links.

- **Live repository:** <https://github.com/Sabtain-Dev/Portfolio>
- **Live Portfolio:** <https://sabtaindev.pages.dev/>

## Features

- Responsive dark theme built with React 19 and Tailwind CSS 4.
- Accessible skip navigation and keyboard-friendly controls.
- Sticky navigation, mobile menu, and scroll progress indicator.
- GSAP entrance and scroll animations with reduced-motion support.
- Interactive technical skills map with category selection and automatic rotation.
- Lazy-loaded Three.js desktop model with loading progress, textures, skeleton UI, and postprocessing.
- Centralized profile, experience, project, skills, services, education, and certification data.
- Downloadable resume and direct email, GitHub, and LinkedIn links.
- Page metadata, favicon, theme color, Open Graph tags, and social-ready descriptions.
- Crossfade loading screen that waits for fonts, images, and the 3D model.

## Tech stack

- **Frontend:** React 19, JavaScript (ES modules), Tailwind CSS 4
- **Build:** Vite 8
- **Animation:** GSAP, `@gsap/react`
- **3D:** Three.js, React Three Fiber, Drei, `@react-three/postprocessing`
- **UI assets:** Simple Icons, Skeleton CSS
- **Quality:** ESLint 10
- **Package manager:** npm

## Project structure

```text
Portfolio/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
├── public/
│   ├── favicon.png
│   ├── snapdeploy-icon.png
│   └── desktop_pc/
│       ├── scene.gltf
│       ├── scene.bin
│       ├── license.txt
│       └── textures/
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── components/
    │   ├── Button.jsx
    │   ├── LoadingScreen.jsx
    │   ├── Footer.jsx
    │   ├── Navbar.jsx
    │   ├── Reveal.jsx
    │   ├── ScrollProgress.jsx
    │   ├── SectionLabel.jsx
    │   └── SkillMap.jsx
    ├── data/
    │   ├── Sabtain_Khan_Resume.pdf
    │   ├── portfolio.js
    │   └── profile.png
    ├── sections/
    │   ├── About.jsx
    │   ├── Contact.jsx
    │   ├── Experience.jsx
    │   ├── Hero.jsx
    │   └── Projects.jsx
    ├── three/
    │   ├── AICore.jsx
    │   ├── AIScene.jsx
    │   └── Threedemo.jsx
    └── utils/
        └── scrollToSection.js
```

## Getting started

Use a Node.js version supported by Vite 8 (Node.js 20.19+ or 22.12+ is recommended) and npm.

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal. Stop the server with `Ctrl+C`.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create the production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint. |

## Updating portfolio content

Edit [`src/data/portfolio.js`](./src/data/portfolio.js) to update the profile, contact details, experience, projects, featured project IDs, skills, services, education, certifications, and resume label. The page currently renders the profile, skills, services, experience, selected projects, and contact information; education and certification data are stored there but do not currently have page sections.

The hero model and textures are loaded from [`public/desktop_pc/`](./public/desktop_pc/). Project and social links are configured in the portfolio data. Update metadata in [`index.html`](./index.html) when changing the portfolio owner or publishing on a production domain.

## Deployment

Run the production build and lint checks before deployment:

```bash
npm run lint
npm run build
```

Deploy the contents of `dist/` to a static host configured to serve the single-page app entry point for page requests. The GLTF model and its textures are served from `public/desktop_pc/` as static assets.

Example: Vite's generated `dist/` directory can be deployed to Vercel, Netlify, GitHub Pages, Render, or another static host. Configure the host to use the project root and the `npm run build` output directory.

## Contributing

Suggestions, bug reports, and documentation corrections are welcome. Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before submitting a change and use the repository's issue and pull request templates.

## Security

Please report suspected vulnerabilities privately using the process in [SECURITY.md](./SECURITY.md). Do not open a public issue for sensitive security details.

## License

This repository is provided for viewing and educational inspiration. The source code, design, and assets are protected by an All Rights Reserved license. Reproduction, modification, redistribution, or commercial use is not permitted without prior written permission. See [LICENSE](./LICENSE).

## Author

Muhammad Sabtain Khan — AI Engineer / Full-Stack Developer

- GitHub: <https://github.com/Sabtain-Dev>
- LinkedIn: <https://www.linkedin.com/in/msabtainkhan/>
- Email: <mailto:msabtainkhan131@gmail.com>
