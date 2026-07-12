# WebcamTest

WebcamTest is a production-ready, privacy-first webcam testing web application built with React, TypeScript, Vite, Tailwind CSS, shadcn/ui-style primitives, Framer Motion, and Lucide icons.

## Architecture

```text
public/                 SEO and social assets
src/components/layout/  Shell components such as the header
src/components/ui/      Reusable shadcn-style UI primitives
src/components/webcam/  Camera hook and tester experience
src/data/               Product content, FAQ, roadmap
src/lib/                Shared utilities
src/types/              Shared TypeScript contracts
```

The webcam module is intentionally isolated so future device tools can live beside it with the same pattern: a focused hook, a focused feature component, and shared UI primitives.

## Features

- Detects available cameras and updates on device changes.
- Live local webcam preview using the browser MediaDevices API.
- Camera switcher, mirror mode, fullscreen, local screenshot capture, and technical info copy.
- Permission status, resolution, frame rate, browser support, secure-context detection, and user-friendly errors.
- Mobile-first responsive landing page with hero, feature cards, how-it-works, FAQ, testimonials, roadmap, and footer.
- SEO-ready metadata, Open Graph, Twitter cards, JSON-LD, robots.txt, sitemap.xml, and canonical URL.
- Dark and light mode with accessible contrast and reduced-motion support.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deployment

Deploy the repository to Vercel, Netlify, Cloudflare Pages, or any static host. Use `npm run build` as the build command and `dist` as the output directory.

## Future improvements

- Add a modular device-test registry for Microphone, Speaker, Keyboard, Mouse, Screen, Dead Pixel, Internet Speed, Battery, and Motion Sensor tests.
- Add Lighthouse CI and Playwright smoke tests.
- Add localized content and additional structured data for FAQ rich results.
- Add optional PWA support for offline access to informational pages.
