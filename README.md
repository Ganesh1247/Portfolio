# Koilada Ganesh — Minimal Editorial 3D Portfolio

A clean, standalone minimal editorial portfolio with subtle 3D WebGL geometry, tactile Polaroid & pinned sticker elements, smooth Lenis scrolling, GSAP ScrollTrigger, and Framer Motion transitions — built with **Vite + React 18 + TypeScript + Three.js (`@react-three/fiber`) + Tailwind CSS**.

---

## Tech Stack

- **Core:** Vite, React 18, TypeScript
- **3D & Motion:** Three.js, `@react-three/fiber`, `@react-three/drei`, GSAP + ScrollTrigger, Framer Motion, Lenis
- **Styling & Icons:** Tailwind CSS, Lucide React

---

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Customization Guide

All portfolio content lives in one centralized file: **`src/data/portfolio.ts`**.

### 1. Edit Bio, Education, Stats, Skills & Projects
Open `src/data/portfolio.ts` and update:
- `person` (name, tagline, rotating roles, education, email, phone, summary)
- `stats` (CGPA, project count, LeetCode solved count, certifications)
- `skillCategories`, `sphereSkillTags`, `marqueeLogos`
- `projects` (tech stack, bullet points, GitHub/Live URLs, case study modal content)
- `timeline` & `certifications`

### 2. Swap Polaroid Portrait & Project Screenshots
- **Hero Polaroid Photo:** Place an image (e.g. `public/images/avatar.jpg`) and set `person.avatarUrl: '/images/avatar.jpg'` in `src/data/portfolio.ts`. Leave it empty to show the warm studio `KG` portrait card.
- **Project Previews:** Place screenshots in `public/images/` and set `imageUrl` on each project in `src/data/portfolio.ts`. Leave `imageUrl: ''` to render the clean architectural schematic diagrams.
- **Resume PDF:** The resume PDF is served from `public/Koilada_Ganesh_ML_Engineer_Resume.pdf`. Replace that file anytime to update the Download Resume link.

### 3. Hook Up the Contact Form (Formspree or EmailJS)
- **Formspree:** Create a free form at [formspree.io](https://formspree.io), copy your endpoint (e.g. `https://formspree.io/f/xxxxxxx`), and paste it into `contactForm.formspreeEndpoint` in `src/data/portfolio.ts`.
- **EmailJS:** Alternatively, install `@emailjs/browser` and call `emailjs.send(...)` inside `handleSubmit` in `src/components/sections/ContactSection.tsx`.

---

## Deploying to Vercel / Netlify

- **Vercel:** Push to GitHub and import in [Vercel](https://vercel.com/new) — `vercel.json` is preconfigured.
- **Netlify:** Push to GitHub and import in Netlify — `netlify.toml` is preconfigured.
