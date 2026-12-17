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

