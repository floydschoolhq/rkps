# Technology Stack and Dependencies — RKPS Website

**Document Version:** 1.0.0  
**Generation Date:** 2026-12-15  
**Source Documentation:** Companion to [TECHNICAL_DOCUMENTATION.md](./TECHNICAL_DOCUMENTATION.md)

---

## 1. Core Technology Stack

| Layer | Technology | Version (`package.json` / Installed) | Purpose & Actual Usage |
| :--- | :--- | :--- | :--- |
| **Document Shell** | HTML5 | — | `main/index.html` mounts `#root`, loads favicon `/photo/logo.jpg`, and connects Google Fonts. |
| **Language** | JavaScript (ES Modules) | `"type": "module"` | Modern JSX/ES modules in `main/src/`. TypeScript is not used. |
| **UI Framework** | React & React DOM | `^19.2.8` / `19.3.1` | Component rendering, hooks, `React.lazy`, `Suspense`. |
| **Client Routing** | React Router DOM | `^7.18.5` / `7.18.5` | `BrowserRouter`, `Routes`, `Route`, `Link`, `useNavigate`, `useLocation`. |
| **Build Tool** | Vite + `@vitejs/plugin-react` | `^8.3.0` (`8.3.8`) / `^6.1.1` (`6.3.0`) | Dev server (`localhost:5175`), HMR, `@`/`@assets` aliases, Rolldown production bundler. |
| **Styling** | Tailwind CSS + PostCSS + Autoprefixer | `3.4.19` / `8.5.33` / `10.6.2` | Utility classes, custom `sas` theme colors, `short` screen media query, `Bebas Neue` & `DM Sans` font utilities. |
| **Animations** | GSAP (`gsap`) | `^3.15.1` / `3.15.1` | `ScrollTrigger` and `SplitText` for scroll reveals, parallax scrubbing, counters, and `AccordionGallery`. |
| **Icons** | Lucide React | `^1.48.0` / `1.73.0` | UI icons across navigation, cards, forms, and modals (plus 3 inline brand SVGs in `Footer.jsx`). |
| **Effects** | `canvas-confetti` | `^1.9.4` / `1.9.4` | Confetti animation triggered on `ContactPage` form submission. |
| **Typography** | Google Fonts CDN | External `<link>` | `Bebas Neue` (display headings) and `DM Sans` (body copy, weights 300–900). |
| **Hosting** | Vercel (Configured) | `main/vercel.json` | Vite framework preset, `dist` output, SPA `/(.*) -> /index.html` rewrite. |
| **Version Control** | Git & GitHub | — | `https://github.com/floydschoolhq/rkps.git` (`main` branch). |

---

## 2. Complete Dependency Inventory & Licensing

All versions and licenses below were verified directly against `main/package.json` and `main/node_modules/<pkg>/package.json`.

### Production Dependencies

| Package | Declared Range | Installed Version | License | Where Used | Maintenance Considerations |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `react` | `^19.2.8` | `19.3.1` | MIT | App-wide | Latest React 19; well-maintained. |
| `react-dom` | `^19.2.8` | `19.3.1` | MIT | `main/src/main.jsx` | Matches `react` version. |
| `react-router-dom` | `^7.18.5` | `7.18.5` | MIT | `App.jsx`, `Header.jsx`, `Footer.jsx`, `ScrollToTop.jsx`, `PageHero.jsx`, pages | React Router v7; actively maintained. |
| `gsap` | `^3.15.1` | `3.15.1` | Standard 'no charge' license (`https://gsap.com/standard-license.`) | `lib/gsap.js`, `useInView.js`, `Hero.jsx`, `CorePillars.jsx`, `LearningStages.jsx`, `CountUp.jsx`, `MemoriesParallaxGallery.jsx`, `AccordionGallery.jsx`, `PageHero.jsx`, `FacilitiesPage.jsx`, `GalleryPage.jsx` | Review GSAP standard license terms for client/commercial projects; note `SplitText` is now included in GSAP 3.15+. |
| `lucide-react` | `^1.48.0` | `1.73.0` | ISC | Components, modals, and pages | Tree-shaken ESM icon imports. |
| `canvas-confetti` | `^1.9.4` | `1.9.4` | ISC | `src/pages/ContactPage.jsx` only | Lightweight; used solely for Contact form submission effect. |

### Development Dependencies

| Package | Declared Range | Installed Version | License | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `vite` | `^8.3.0` | `8.3.8` | MIT | Build tool, dev server, Rolldown bundler |
| `@vitejs/plugin-react` | `^6.1.1` | `6.3.0` | MIT | JSX/React Fast Refresh support |
| `tailwindcss` | `^3.4.19` | `3.4.19` | MIT | Tailwind CSS v3 engine (note v4 exists; project uses v3 config format) |
| `postcss` | `^8.5.28` | `8.5.33` | MIT | PostCSS runner |
| `autoprefixer` | `^10.6.1` | `10.6.2` | MIT | CSS vendor prefixing |

---

## 3. Tooling Gaps Identified

- **No Linter or Formatter:** ESLint and Prettier are not installed or configured.
- **No Type Checking:** Neither TypeScript nor JSDoc type checking is configured.
- **No Test Runner:** No unit, component, or E2E testing libraries are present in `package.json`.
- **No Runtime Image Optimizer:** Images are pre-converted `.webp`/`.jpeg` files rather than processed via a Vite image pipeline.
