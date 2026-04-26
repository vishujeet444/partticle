# Partticle — Modern Particle Landing Page

A **production-ready**, futuristic landing page with **lazy-loaded** tsParticles, **Framer Motion** micro-interactions, and a clean Tailwind (v4) glass UI system.

## Tech

- React + TypeScript (Vite)
- Tailwind CSS (via `@tailwindcss/vite`)
- Framer Motion
- tsParticles (`@tsparticles/react` + `@tsparticles/slim`)

## Features

- Sticky transparent navbar → blur on scroll
- Full-screen hero with optimized network particles
- Scroll-based section reveal + staggered feature cards
- Interactive section with:
  - particle density slider
  - background accent picker
  - cursor-reactive particle preview (lazy-mounted in viewport)
- Theme toggle (dark / light / system) with persistence

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  components/
  hooks/
  sections/
  utils/
```
