# Muhammad Sabtain Khan Portfolio

A modern portfolio website built for an AI Engineer and Full-Stack Developer. The site presents experience, technical strengths, selected AI and software projects, and contact information in a polished, animated layout.

This project is built with React, Vite, Tailwind CSS, GSAP, and Three.js / React Three Fiber to create a high-end personal brand experience with motion, layered visuals, and responsive sections.

## Project overview

This portfolio showcases:

- AI and ML engineering work
- LLM, RAG, and intelligent systems projects
- Full-stack product development experience
- Clean, dark-mode brand presentation
- Animated scroll and interaction effects
- 3D visuals and immersive UI motion

## Current folder structure

```text
Portfolio/
├── README.md
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
├── docs/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   ├── components/
│   │   ├── Button.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── Reveal.jsx
│   │   ├── ScrollProgress.jsx
│   │   ├── SectionLabel.jsx
│   │   └── SkillMap.jsx
│   ├── data/
│   │   └── portfolio.js
│   ├── sections/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Experience.jsx
│   │   ├── Hero.jsx
│   │   └── Projects.jsx
│   └── three/
│       ├── AICore.jsx
│       ├── AIScene.jsx
│       └── Threedemo.jsx
└── package-lock.json
```

## Tech stack

- React 19
- Vite 8
- Tailwind CSS 4
- GSAP and ScrollTrigger
- Three.js
- React Three Fiber
- @react-three/drei
- @react-three/postprocessing
- ESLint for code quality

## Main application structure

### Core app entry
- `src/App.jsx` sets up the page layout and main sections
- `src/main.jsx` boots the application

### UI and reusable components
- `src/components/Navbar.jsx` for the fixed navigation and mobile menu
- `src/components/ScrollProgress.jsx` for the scroll indicator
- `src/components/Button.jsx` for CTA buttons
- `src/components/Footer.jsx` for footer content and links
- `src/components/Reveal.jsx` for reveal-based motion effects
- `src/components/SectionLabel.jsx` and `src/components/SkillMap.jsx` for content styling and skill presentation

### Portfolio data
- `src/data/portfolio.js` stores profile, role, experience, projects, and contact metadata

### Page sections
- `src/sections/Hero.jsx` for introduction and hero layout
- `src/sections/About.jsx` for profile and focus summary
- `src/sections/Experience.jsx` for career timeline and responsibilities
- `src/sections/Projects.jsx` for project portfolio cards and highlights
- `src/sections/Contact.jsx` for professional contact details

### 3D and animation layer
- `src/three/Threedemo.jsx` renders the 3D hero visual
- `src/three/AIScene.jsx` and `src/three/AICore.jsx` support the interactive AI-driven visual system

## Getting started

### Prerequisites

- Node.js 18+ recommended
- npm or another package manager

### Install dependencies

```bash
npm install
```

### Run locally

```bash
npm run dev
```

This starts the Vite development server, usually at:

```text
http://localhost:5173
```

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Lint the project

```bash
npm run lint
```

## Scripts

From `package.json`:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  }
}
```

## Notes

- The portfolio is structured as a single-page React app with strong emphasis on visual identity and story-driven sections.
- The design uses a dark, futuristic aesthetic with cyan highlights and sci-fi inspired interface patterns.
- Content is driven from `src/data/portfolio.js`, making it easy to update personal information, roles, experience, and projects.
- The 3D scene and GSAP animations are optional enhancements designed to give the portfolio a premium creative tone.

## Author

Muhammad Sabtain Khan

AI Engineer / Full-Stack Developer

- GitHub: https://github.com/Sabtain-Dev
- LinkedIn: https://www.linkedin.com/in/msabtainkhan/
- Email: msabtainkhan131@gmail.com

## License

This project is currently for personal portfolio use. Review the repository settings and any legal requirements before commercial reuse or redistribution.