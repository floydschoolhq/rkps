# Frontend System Architecture — RKPS Website

**Document Version:** 1.0.0  
**Generation Date:** 2026-12-15  
**Source Documentation:** Companion to [TECHNICAL_DOCUMENTATION.md](./TECHNICAL_DOCUMENTATION.md)

---

## 1. Entry Point & Boot Sequence

1. **`main/index.html`**: Defines `<div id="root"></div>`, viewport metadata (`viewport-fit=cover`), favicon (`/photo/logo.jpg`), and Google Fonts (`Bebas Neue`, `DM Sans`).
2. **`main/src/main.jsx`**: Imports `index.css` and mounts `<App />` inside `<React.StrictMode>` using `ReactDOM.createRoot`.
3. **`main/src/lib/gsap.js`**: Registers GSAP `ScrollTrigger` and `SplitText` plugins on module import and invokes `ScrollTrigger.refresh()` on `window.load` and `document.fonts.ready`.
4. **`main/src/App.jsx`**: Wraps `<AppShell />` in `<BrowserRouter>`.

---

## 2. Layout & Code-Splitting Architecture

- **`HomePage` is eagerly bundled** inside the entry chunk so the landing route renders without an extra network round-trip.
- **All 11 subpages use `React.lazy()`** inside `<Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>` and are wrapped in `SubpageWrapper` (`pt-[64px] sm:pt-[72px] animate-fadeIn`) to offset the fixed header.
- **Persistent Shell:** `ScrollToTop`, `WhatsNewDrawer`, fixed left-edge `Apply Now` tab, `Header`, `Footer`, and 3 global modals (`AdmissionModal`, `VisitModal`, `ErpLoginModal`) remain mounted across route transitions.

### High-Level Frontend Architecture

```mermaid
flowchart TD
    Browser["Browser"] --> HTML["main/index.html"]
    HTML --> Main["main/src/main.jsx"]
    Main --> App["App.jsx (BrowserRouter + AppShell)"]

    subgraph GlobalShell["Persistent AppShell"]
        Header["Header (Bar, Search Overlay, Mega-Menu)"]
        Drawer["WhatsNewDrawer"]
        ApplyBtn["Fixed Left Apply Now Button"]
        ScrollMgr["ScrollToTop"]
        Router["Routes + Suspense"]
        Footer["Footer"]
        Modals["AdmissionModal / VisitModal / ErpLoginModal"]
    end

    App --> GlobalShell
    Router -->|"/" and "*"| Home["HomePage (Eager)"]
    Router -->|"/vision-mission ... /contact"| Sub["11 Lazy Subpages (SubpageWrapper)"]
```

---

## 3. Unified Navigation & Action Dispatch

`AppShell` centralizes all cross-cutting navigation and overlay triggers inside `handleNavigateAction(item)`:

```mermaid
flowchart LR
    Source["Header / Menu / Search / Drawer / HomePage"] --> Dispatch["handleNavigateAction(item)"]
    Dispatch -->|"item.action"| ModalCheck{"Action Name"}
    ModalCheck -->|"admission"| Adm["setAdmissionOpen(true)"]
    ModalCheck -->|"visit"| Vis["setVisitOpen(true)"]
    ModalCheck -->|"erp-parent / student / staff"| Erp["setErpRole(...) + setErpOpen(true)"]
    ModalCheck -->|"whats-new"| WN["setWhatsNewOpen(true)"]

    Dispatch -->|"item.href"| Ext{"item.external?"}
    Ext -->|"true"| Blank["window.open(href, _blank, noopener,noreferrer)"]
    Ext -->|"false"| SameTab["window.location.href = href"]

    Dispatch -->|"item.to"| Hash{"Same pathname + #hash?"}
    Hash -->|"true"| Scroll["document.getElementById(hash).scrollIntoView"]
    Hash -->|"false"| Nav["navigate(item.to)"]
```

---

## 4. Component Hierarchy

```mermaid
flowchart TD
    AppShell["AppShell"] --> Header["Header"]
    AppShell --> Drawer["WhatsNewDrawer"]
    AppShell --> Footer["Footer"]
    AppShell --> Modals["AdmissionModal + VisitModal + ErpLoginModal"]

    AppShell --> HomePage["HomePage"]
    HomePage --> Hero["Hero"]
    HomePage --> CorePillars["CorePillars"]
    HomePage --> WhyChoose["WhyChooseRkps > CountUp"]
    HomePage --> Stages["LearningStages > TabStrip"]
    HomePage --> Floyd["FloydSchool"]
    HomePage --> Future["PreparedForFuture > StudentTestimonials"]
    HomePage --> Life["LifeAtRkps > StudentTestimonials + MemoriesParallaxGallery"]
    HomePage --> CTA["ComeAndSeeCta"]

    AppShell --> Subpages["11 Lazy Subpages"]
    Subpages --> PageHero["PageHero (Shared Hero + Batch Scroll Reveal)"]
    Subpages --> AdmForm["AdmissionsPage > AdmissionApplicationForm"]
    Subpages --> Gal["GalleryPage > AccordionGallery + PhotoWall + Lightbox"]
    Subpages --> Fac["FacilitiesPage > HeroCollage + FacilityRow + Lightbox"]
```

---

## 5. State Management, Hooks & Data Flow

- **State Management:** Pure React local state (`useState`, `useRef`). No Redux, Zustand, or React Context API is used.
- **Custom Hooks:**
  - `useInView` (`src/hooks/useInView.js`): Creates GSAP `ScrollTrigger` timelines per section, animates `.sas-reveal-*` elements, and runs `SplitText` word-mask reveals on `h2` headings.
  - `useOnScreen` (`src/hooks/useOnScreen.js`): Bidirectional `IntersectionObserver` to play/pause hero and principal videos when entering/leaving the viewport.
  - `useBodyScrollLock` (`src/hooks/useBodyScrollLock.js`): Reference-counted `document.body.style.overflow = 'hidden'` for modals/lightboxes.
- **Audio Autoplay Handling:** `playWithSound` (`src/lib/playWithSound.js`) attempts unmuted playback and falls back to muted playback with one-time gesture listeners (`pointerup`, `touchend`, `keydown`, `click`) if blocked by browser autoplay rules.

### Data & Form Submission Flow

```mermaid
flowchart TD
    Data["Static Data (src/data/*.js)"] --> Components["React Pages & Components"]
    Components -->|"AdmissionApplicationForm / AdmissionModal / VisitModal / ComeAndSeeCta"| Mailto["mailto:rkps.gzb@gmail.com"]
    Components -->|"ContactPage Form"| ContactMail["mailto: SCHOOL_INFO.email (rkps.gzb@gmail.com) + canvas-confetti"]
    Components -->|"ErpLoginModal"| FakeAuth["Local React State (1.5s Simulated Redirect)"]
```

---

## 6. Styling & Asset Architecture

- **Styling:** Tailwind CSS v3 (`main/tailwind.config.js`) + `main/src/index.css` (CSS variables, `.btn-sas*`, `.modal-panel`, `.tab-strip`, `.floyd-gradient-text`, keyframe utilities, `prefers-reduced-motion` rules) + `main/src/components/AccordionGallery.css`.
- **Assets:** Static ES imports via `@assets` (`main/src/assets/*`) are hashed by Vite into `dist/assets/`; static files in `main/public/*` are copied directly to `dist/` and referenced via root-relative paths (`/photo/...`, `/videos/...`, `/imp%20docs/...`, `/fee-structure.pdf`).
