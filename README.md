# Koilada Ganesh — Minimal Editorial 3D Portfolio

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-171717?style=for-the-badge&logo=vercel)](https://portfolio-three-wheat-xzjg709he2.vercel.app/)

**Live Website:** [https://portfolio-three-wheat-xzjg709he2.vercel.app/](https://portfolio-three-wheat-xzjg709he2.vercel.app/)

A minimal, editorial-style interactive 3D portfolio for **Koilada Ganesh** (B.Tech AI & Data Science student), featuring custom physics micro-interactions, an interactive 3D split-apart skill globe, arched doorway project portals, and a dual Light / Black theme switchable via a hanging knotted pull-cord.

---

## Key Features & Interactions

- **Animated Orbital Preloader & Live Tab Favicon:** Dual-ring orbital `KG` preloader paired with a real-time `<canvas>` animated browser tab favicon while loading, transitioning to a vector SVG monogram (`public/favicon.svg`).
- **Editorial Hero Section:**
  - Proximity-wave kinetic letter animation on hover (`Koilada Ganesh`) with rotating role typewriter.
  - Clickable hanging ID badge card with a yellow lanyard strap that swings with spring pendulum physics on click.
  - Floating pastel chips (`DEEP LEARNING`, `COMPUTER VISION`, `FULL-STACK AI`) and magnetic pill CTAs (`View Projects`, `Download Resume`, `Contact Me`).
- **Pull-Cord Theme Switcher + Jilebi Spiral Wipe:** Pull or click the knotted thread hanging at the top-right corner to switch between the warm ivory Light theme and exact-opposite Black theme via an animated swirling jilebi-coil transition.
- **Center-Origin Iris Section Navigation:** Clicking any header link (`About`, `Skills`, `Projects`, `Contact`) triggers a two-stage circular cover and reveal wipe from the center of the screen.
- **Interactive 3D Closed Skill Ball & Falling Skills:**
  - Solid 3D sphere wrapped in square skill tiles that split radially outward when pointing anywhere inside the Skills section or 3D globe.
  - Domain filter tabs, animated proficiency counters/bars, gravity-drop skill text strings, and a horizontal tech marquee.
- **Arched Home Door Project Portals:** Interactive 3D-hinged arched doorways for **QFedAutoML**, **EcoGlance**, and **Medizen AI** that crack open on hover and zoom inward to launch each live deployment on click.
- **Playful Contact Form:** Minimal underline form whose **Send Message** button smoothly dodges the cursor until both a valid email and message are entered.

---

## Tools & Tech Stack

| Category | Tools & Libraries |
| --- | --- |
| **Framework & Language** | React 18, TypeScript 5.6, Vite 6 |
| **3D Graphics** | Three.js (`three`), `@react-three/fiber`, `@react-three/drei` |
| **Animations & Scroll** | Framer Motion, GSAP (`ScrollTrigger`), Lenis Smooth Scroll |
| **Styling & Icons** | Tailwind CSS, PostCSS, Autoprefixer, Lucide React |
| **Hosting & Deployment** | Vercel (`vercel.json`), Netlify (`netlify.toml`) |

---

## Project Structure

```text
public/
  ├── favicon.svg                               # Animated orbital KG vector favicon
  ├── Koilada_Ganesh_ML_Engineer_Resume.pdf   # Downloadable resume PDF
  └── images/ganesh-portrait.jpg              # Hero ID card portrait
src/
  ├── data/portfolio.ts                       # Single-source data & config file
  ├── hooks/
  │   ├── useAnimatedFavicon.ts               # Canvas tab favicon animation while loading
  │   ├── usePerformanceMode.ts               # DPR & prefers-reduced-motion detection
  │   └── useTheme.ts                         # Light / Black theme persistence
  ├── components/
  │   ├── sections/                           # Hero, About, Skills, Projects, Contact, Footer
  │   ├── three/SkillSphereCanvas.tsx         # 3D closed skill ball with split-on-hover tiles
  │   └── ui/                                 # Navbar, Preloader, PullCordToggle, JilebiThemeWipe, BubbleReveal, etc.
  ├── App.tsx
  └── index.css
```

---

## Getting Started Locally

```bash
npm install
npm run dev
```

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

---

## Customization Guide

All content is centralized in **`src/data/portfolio.ts`**:

- **`person`:** Name, tagline, rotating roles, education (`degree`, `institution`, `cgpa`), email, phone (rendered only in Contact), `resumeUrl`, `avatarUrl`, and summary.
- **`heroChips`:** Edit the three floating Hero labels (`['DEEP LEARNING', 'COMPUTER VISION', 'FULL-STACK AI']`).
- **`stats`:** Update numeric or text highlights (e.g., `CGPA`, `Deployed AI Systems`, `Google Student Ambassador`).
- **`skillCategories`, `sphereSkillTags`, `marqueeLogos`:** Update skill groups, 3D ball tags, and marquee items.
- **`projects`:** Update titles, summaries, door pastel tints, tech stacks, `githubUrl`, and `liveUrl`.
- **`contactForm.formspreeEndpoint`:** Add a [Formspree](https://formspree.io) endpoint URL (or integrate EmailJS in `src/components/sections/ContactSection.tsx`).

---

## Deployment

- **Vercel (Live):** Deployed at [https://portfolio-three-wheat-xzjg709he2.vercel.app/](https://portfolio-three-wheat-xzjg709he2.vercel.app/) using `vercel.json`.
- **Netlify:** Preconfigured with `netlify.toml` (`npm run build`, publish `dist`).
