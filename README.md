# MALGU — React + TypeScript frontend

A responsive MALGU marketing-site frontend built with Vite, React, TypeScript, Tailwind CSS v4, Framer Motion and React Router.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Structure
```text
src/
├── app/                 # App routes and app-level setup
├── components/
│   ├── layout/          # Navbar, footer, shared container, scroll behaviour
│   ├── sections/        # Homepage sections, each in its own component
│   └── ui/              # Reusable UI behaviour (scroll reveal)
├── pages/               # Route-level page components
├── styles/              # Global styles, design tokens and responsive CSS
└── main.tsx             # React entry point
```

## Notes
- Tailwind CSS v4 is enabled through `@tailwindcss/vite`; the design uses a small custom CSS layer for precise brand styling.
- Framer Motion handles entrance/reveal motion. Reduced-motion preferences are respected.
- React Router is configured with a home route and a 404 route. Homepage navigation uses section anchors because those destinations are sections, not separate pages.
- The founder images are temporary Unsplash placeholders. Replace them with approved MALGU portraits before launch.
- The product mockup is a CSS illustration placeholder. Replace it with real product screenshots when available.
- The “try it” CTA is a placeholder anchor. There is no backend, authentication, WhatsApp connection, analytics or form submission yet.
- The testimonials and 82% statistic are demo content carried over from the preview direction. Verify claims and obtain approval before publishing.
