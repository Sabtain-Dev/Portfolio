# Muhammad Sabtain Khan — Portfolio

A responsive, single-page portfolio for an AI Engineer and Full-Stack Developer. It presents a profile, engineering approach, skills, services, experience, selected projects, and contact links.

## Features

- Responsive dark interface built with React and Tailwind CSS.
- Single-page navigation with a mobile menu and scroll progress indicator.
- GSAP reveal and hero animations, with reduced-motion handling.
- Interactive technical skills map with category selection and automatic rotation while visible.
- Lazy-loaded, interactive Three.js desktop model in the hero, with a skeleton loading placeholder.
- Profile, experience, project, skills, services, education, and certification data maintained in one file.
- Downloadable resume, email contact, and GitHub and LinkedIn links.
- Page metadata, favicon, and social-sharing title and description.

## Tech stack

- React 19 and Vite 8
- Tailwind CSS 4 and Skeleton CSS 2
- GSAP and `@gsap/react`
- Three.js, React Three Fiber, Drei, and postprocessing
- ESLint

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
    │   ├── Footer.jsx
    │   ├── Navbar.jsx
    │   ├── Reveal.jsx
    │   ├── ScrollProgress.jsx
    │   ├── SectionLabel.jsx
    │   └── SkillMap.jsx
    ├── data/
    │   ├── portfolio.js
    │   └── resume.pdf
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

Use a Node.js version supported by Vite 8 and npm.

```bash
npm install
npm run dev
```

Vite prints the local development URL after the server starts.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create the production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run ESLint. |

## Updating portfolio content

Edit [`src/data/portfolio.js`](./src/data/portfolio.js) to update the profile, contact details, experience, projects, featured project IDs, skills, services, education, certifications, and resume label. The page currently renders the profile, skills, services, experience, selected projects, and contact information; education and certification data are stored there but do not currently have page sections.

The hero model is loaded from `public/desktop_pc/`. The project and social links are configured in the portfolio data. Update the metadata in `index.html` when changing the portfolio owner or publishing on a production domain.

## Deployment

Run the production build and lint checks before deployment:

```bash
npm run lint
npm run build
```

Deploy the contents of `dist/` to a static host configured to serve the single-page app entry point for page requests. The GLTF model and its textures are served from `public/desktop_pc/` as static assets.

## Author

Muhammad Sabtain Khan — AI Engineer / Full-Stack Developer

- GitHub: <https://github.com/Sabtain-Dev>
- LinkedIn: <https://www.linkedin.com/in/msabtainkhan/>
- Email: <mailto:msabtainkhan131@gmail.com>