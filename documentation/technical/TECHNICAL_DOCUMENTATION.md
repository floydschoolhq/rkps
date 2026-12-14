# Technical Documentation — Radha Krishna Public School (RKPS) Website

**Document Version:** 1.0.0  
**Generation Date:** 2026-12-15  
**Repository:** `https://github.com/floydschoolhq/rkps.git` (Branch: `main`)  
**Application Root:** `main/` (`package.json` name: `rkps-main`, version `1.0.0`)  
**Architecture Type:** Frontend-Only Single-Page Application (SPA)

---

## Table of Contents

- [SECTION 01: Project Overview](#section-01-project-overview)
- [SECTION 02: Technology Stack](#section-02-technology-stack)
- [SECTION 03: Frontend System Architecture](#section-03-frontend-system-architecture)
- [SECTION 04: Complete Project Directory Structure](#section-04-complete-project-directory-structure)
- [SECTION 05: Complete Website Page Documentation](#section-05-complete-website-page-documentation)
- [SECTION 06: Component Documentation](#section-06-component-documentation)
- [SECTION 07: Features and Functionality](#section-07-features-and-functionality)
- [SECTION 08: UI/UX and Design System](#section-08-uiux-and-design-system)
- [SECTION 09: Responsive Design](#section-09-responsive-design)
- [SECTION 10: Routing and Navigation](#section-10-routing-and-navigation)
- [SECTION 11: External Integrations](#section-11-external-integrations)
- [SECTION 12: Asset Management](#section-12-asset-management)
- [SECTION 13: Installation and Local Development Setup](#section-13-installation-and-local-development-setup)
- [SECTION 14: Environment Configuration](#section-14-environment-configuration)
- [SECTION 15: Build and Deployment Documentation](#section-15-build-and-deployment-documentation)
- [SECTION 16: SEO Documentation](#section-16-seo-documentation)
- [SECTION 17: Frontend Performance](#section-17-frontend-performance)
- [SECTION 18: Frontend Security](#section-18-frontend-security)
- [SECTION 19: Accessibility](#section-19-accessibility)
- [SECTION 20: Testing and Quality Assurance](#section-20-testing-and-quality-assurance)
- [SECTION 21: Dependencies and Licensing](#section-21-dependencies-and-licensing)
- [SECTION 22: Technical Limitations](#section-22-technical-limitations)
- [SECTION 23: Future Improvements](#section-23-future-improvements)
- [SECTION 24: Developer Handover Guide](#section-24-developer-handover-guide)
- [SECTION 25: Final Technical Audit Summary](#section-25-final-technical-audit-summary)

---

## SECTION 01: Project Overview

| Attribute | Verified Value |
| :--- | :--- |
| **Project Name** | Radha Krishna Public School (RKPS) Website (`rkps-main`) |
| **Website Description** | Official institutional frontend web application for Radha Krishna Public School, Ghaziabad (CBSE-affiliated, Nursery to Class X, established 2004). |
| **Website Category** | K–10 Educational Institution / School Marketing & Informational Website |
| **Frontend-Only Status** | Confirmed 100% client-side Single-Page Application (SPA) with static data modules (`main/src/data/*`) and static media/document assets (`main/public/*`, `main/src/assets/*`). No backend server, database, CMS, or authentication API exists in the repository. |
| **Target Audience** | Prospective parents and guardians, current students and families, CBSE/regulatory compliance reviewers, and visiting school community members in Ghaziabad (Lal Kuan, Pratap Vihar, and surrounding areas). |
| **Website URL** | No production custom domain URL is configured inside `main/` source or `main/vercel.json`. Partner link points to `https://floydschool.in` / `https://floydschool.in/school-partnerships`. |
| **Project Status** | Active development / pre-handover static frontend build. Core pages and UI are built and compile cleanly (`vite build` succeeds), while several data items remain placeholder/pending (`TC_SESSIONS` empty, curriculum PDFs missing, ERP login simulated). |
| **Development Environment** | Verified on Node.js `v24.13.0`, npm `11.6.2`, Vite `8.3.8` (`dev` server configured on port `5175`), React `19.3.1`, Tailwind CSS `3.4.19`. |

### Project Objectives & Purpose
1. Present RKPS's institutional identity, history (since 2004), leadership messages (Founder & Managing Director Mr. Satish Yadav, Principal Dr. Rupa Rani Tyagi), and CBSE affiliation credentials (`2132212 / 2130572`, School Code `60883`).
2. Communicate the Nursery–Class X academic pathway, campus facilities, technology partnership (Floyd School of Technology), and student/parent testimonials.
3. Provide admissions guidelines, fee structure PDF access, age criteria, online admission/enquiry workflows (`mailto:`-backed), and campus visit scheduling.
4. Publish CBSE Mandatory Public Disclosure (Appendix IX) tables and scanned compliance documents, alongside a searchable Transfer Certificates directory structure.

### Project Scope & Main Features
- **12 implemented client-side routes** (Home + 11 subpages, plus `*` catch-all fallback to Home).
- **SAS-inspired visual architecture:** Smart sticky header with mega-menu drawer, live client-side search overlay, left-docked "What's New?" announcement drawer, and left-edge "Apply Now" tab.
- **Rich media & motion:** GSAP (`ScrollTrigger`, `SplitText`) scroll choreography, full-screen hero video/photo slider, vertical 9:16 video reel carousels for parent and student reviews, 4-column parallax memory wall, interactive horizontal/vertical accordion gallery, and masonry photo wall with lightbox.
- **Interactive modals:** Admission Application modal (`mailto:`), Campus Tour Visit modal (`mailto:`), and a simulated Institutional ERP Portal login modal.

---

## SECTION 02: Technology Stack

All technologies below are verified directly from `main/package.json`, `main/package-lock.json`, `main/node_modules/*/package.json`, `main/index.html`, and configuration files.

| Category | Technology | Declared (`package.json`) | Installed (`node_modules`) | Purpose & Actual Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Markup** | HTML5 | — | — | Single entry shell (`main/index.html`) mounting `#root`, favicon, viewport meta, and Google Fonts links. |
| **Styling** | CSS3 + Tailwind CSS | `^3.4.19` | `3.4.19` | Utility-first styling (`main/tailwind.config.js`, `main/src/index.css`) plus custom CSS variables, keyframes, `.modal-panel`, `.tab-strip`, `.floyd-gradient-text`, and `AccordionGallery.css`. |
| **CSS Processing** | PostCSS | `^8.5.28` | `8.5.33` | Processes Tailwind directives and runs Autoprefixer (`main/postcss.config.js`). |
| **Vendor Prefixing** | Autoprefixer | `^10.6.1` | `10.6.2` | Adds CSS vendor prefixes during build (`main/postcss.config.js`). |
| **Language** | JavaScript (ES Modules) | `"type": "module"` | — | Modern ES2022+ JSX/JS source across `main/src/`. No TypeScript (`tsconfig.json` absent). |
| **UI Framework** | React | `^19.2.8` | `19.3.1` | Component rendering, hooks (`useState`, `useEffect`, `useLayoutEffect`, `useCallback`, `useMemo`, `useRef`), `lazy`/`Suspense`. |
| **DOM Renderer** | React DOM | `^19.2.8` | `19.3.1` | Client-side mounting via `ReactDOM.createRoot` in `main/src/main.jsx`. |
| **Routing** | React Router DOM | `^7.18.5` | `7.18.5` | `BrowserRouter`, `Routes`, `Route`, `Link`, `useNavigate`, `useLocation` in `main/src/App.jsx` and pages/components. |
| **Build Tool** | Vite | `^8.3.0` | `8.3.8` | Dev server (port `5175`), HMR, path aliases (`@`, `@assets`), and Rolldown-based production bundling (`main/vite.config.js`). |
| **React Plugin** | `@vitejs/plugin-react` | `^6.1.1` | `6.3.0` | React fast refresh and JSX transformation in Vite. |
| **Animation** | GSAP (`gsap`) | `^3.15.1` | `3.15.1` | `ScrollTrigger` and `SplitText` plugins (`main/src/lib/gsap.js`) driving scroll reveals, parallax, word masking, counter animations, and accordion layout. |
| **Icons** | Lucide React | `^1.48.0` | `1.73.0` | Vector UI icons across header, sections, modals, and subpages. Custom inline SVGs are used for social icons in `Footer.jsx`. |
| **Visual Effects** | `canvas-confetti` | `^1.9.4` | `1.9.4` | Fires celebratory confetti particles on Contact page form submission (`main/src/pages/ContactPage.jsx`). |
| **Fonts** | Google Fonts (`Bebas Neue`, `DM Sans`) | External CDN | — | Loaded via `<link>` in `main/index.html`. |
| **State Management** | React Local State | Built-in | — | Component-level `useState`/`useRef` and prop callbacks from `AppShell`; no Redux, Zustand, or React Context API is used. |
| **Form Handling** | Native React Controlled Inputs | Built-in | — | HTML5 validation (`required`, `pattern`, `type="tel"`, `type="email"`) + React `useState`; no Formik/React Hook Form/Zod. |
| **Image Optimization** | Static Pre-Converted `.webp` Assets | — | — | No runtime image optimization library (`sharp`, `vite-imagetools`); assets are pre-converted `.webp` alongside `.jpeg`/`.png`. |
| **Version Control** | Git & GitHub | — | — | Hosted at `https://github.com/floydschoolhq/rkps.git` (`main` branch). |
| **Hosting / Deployment** | Vercel (Configured) | — | — | `main/vercel.json` defines Vite framework, `npm run build`, `dist` output, and SPA fallback rewrite. |

---

## SECTION 03: Frontend System Architecture

### Application Entry Point & Initialization
1. `main/index.html` loads Google Fonts (`Bebas Neue`, `DM Sans`), sets `<div id="root"></div>`, and loads `/src/main.jsx` as an ES module.
2. `main/src/main.jsx` imports `React`, `ReactDOM`, `App`, and `./index.css`, then mounts `<App />` inside `<React.StrictMode>`.
3. `main/src/App.jsx` wraps `<AppShell />` in `<BrowserRouter>`.
4. `main/src/lib/gsap.js` registers GSAP `ScrollTrigger` and `SplitText` at module load and attaches `load` and `document.fonts.ready` listeners to call `ScrollTrigger.refresh()`.

### Component-Based & Layout Architecture
`AppShell` serves as the persistent global frame:
- **Global Navigation & Utilities:** `ScrollToTop`, `WhatsNewDrawer`, fixed left-edge `Apply Now` button, `Header` (with embedded Search Overlay and 2-column Split Mega-Menu), and `Footer`.
- **Main Content Area (`<main className="flex-1">`):** `<Suspense fallback={...}>` wrapping `<Routes>`. `HomePage` is eagerly bundled; all 11 subpages are dynamically imported via `React.lazy()` and wrapped in `SubpageWrapper` (`pt-[64px] sm:pt-[72px] animate-fadeIn`) to clear the fixed header.
- **Global Modals:** `AdmissionModal`, `VisitModal`, and `ErpLoginModal` controlled by boolean/role state inside `AppShell`.

### Unified Navigation Action Pattern
`AppShell` defines `handleNavigateAction(item)` (`useCallback`) and passes it down to `Header`, `Footer`, `WhatsNewDrawer`, and `HomePage`:
- `item.action`: Opens modals/drawers (`'admission'`, `'visit'`, `'erp-parent'`, `'erp-student'`, `'erp-staff'`, `'whats-new'`).
- `item.href`: Opens external URLs/PDFs (`window.open(..., '_blank', 'noopener,noreferrer')` when `item.external` is true, else `window.location.href`).
- `item.to`: Performs React Router `navigate(item.to)` or smooth-scrolls to `#hash` if already on `location.pathname`.

### State Management & Data Flow
- **Zero global state library / zero React Context:** All state is local (`useState`) within `AppShell` (modal/drawer open states and `erpRole`) and individual interactive components (active tabs, carousel indices, lightbox indices, form fields).
- **Unidirectional static data flow:** Static JS data modules (`rkpsData.js`, `navigationData.js`, `disclosureData.js`, `tcData.js`) flow into components via ES imports. User interactions flow up to `AppShell` via `onNavigateAction`, `onOpenAdmission`, and `onOpenVisit` callbacks.

### Asset & Styling Architecture
- **Dual asset strategy:**
  - Bundled imports via Vite alias `@assets` (`main/src/assets/*`) for hero/section photos, leadership portraits, Floyd assets, topper photos, and `slides/1.mp4` (hashed into `dist/assets/`).
  - Unprocessed public assets (`main/public/*`) referenced by root-relative string paths (`/photo/...`, `/videos/...`, `/imp%20docs/...`, `/fee-structure.pdf`).
- **Styling:** Tailwind CSS utility classes + custom `@layer base`, `@layer components` (`.btn-sas`, `.btn-sas-outline`, `.btn-sas-ghost`), `@layer utilities`, and CSS custom properties in `main/src/index.css`, complemented by `AccordionGallery.css`.

### High-Level Frontend Architecture Diagram

```mermaid
flowchart TD
    Browser["User Browser"] --> IndexHtml["main/index.html"]
    IndexHtml --> MainJsx["main/src/main.jsx"]
    MainJsx --> AppJsx["App.jsx (BrowserRouter + AppShell)"]

    subgraph Shell["Global AppShell Frame"]
        Scroll["ScrollToTop"]
        Header["Header (Bar + Search + Mega-Menu)"]
        Drawer["WhatsNewDrawer"]
        ApplyTab["Fixed Left Apply Now Tab"]
        Router["React Router v7 (Routes + Suspense)"]
        Footer["Footer"]
        Modals["Global Modals (Admission, Visit, ERP)"]
    end

    AppJsx --> Shell

    subgraph DataLayer["Static Data & Lib Layer"]
        RkpsData["rkpsData.js"]
        NavData["navigationData.js"]
        DiscData["disclosureData.js"]
        TcData["tcData.js"]
        GsapLib["lib/gsap.js + hooks/*"]
    end

    Router --> Eager["HomePage (Eager Bundle)"]
    Router --> Lazy["11 Subpages (React.lazy Chunks)"]
    DataLayer --> Shell
    DataLayer --> Eager
    DataLayer --> Lazy
```

### Component Hierarchy Diagram

```mermaid
flowchart TD
    App["App (BrowserRouter)"] --> AppShell["AppShell"]
    AppShell --> ScrollToTop["ScrollToTop"]
    AppShell --> WhatsNewDrawer["WhatsNewDrawer"]
    AppShell --> Header["Header"]
    AppShell --> Main["main > Suspense > Routes"]
    AppShell --> Footer["Footer"]
    AppShell --> AdmissionModal["AdmissionModal"]
    AppShell --> VisitModal["VisitModal"]
    AppShell --> ErpLoginModal["ErpLoginModal"]

    Main --> HomePage["HomePage"]
    Main --> Subpages["SubpageWrapper > 11 Lazy Pages"]

    HomePage --> Hero["Hero"]
    HomePage --> CorePillars["CorePillars"]
    HomePage --> WhyChooseRkps["WhyChooseRkps"]
    HomePage --> LearningStages["LearningStages"]
    HomePage --> FloydSchool["FloydSchool"]
    HomePage --> PreparedForFuture["PreparedForFuture"]
    HomePage --> LifeAtRkps["LifeAtRkps"]
    HomePage --> ComeAndSeeCta["ComeAndSeeCta"]

    WhyChooseRkps --> CountUp["CountUp"]
    LearningStages --> TabStrip["TabStrip"]
    PreparedForFuture --> StudentTestimonialsP["StudentTestimonials (Parent Mode)"]
    LifeAtRkps --> StudentTestimonialsS["StudentTestimonials (Student Mode)"]
    LifeAtRkps --> MemoriesParallaxGallery["MemoriesParallaxGallery"]

    Subpages --> PageHero["PageHero (Shared on all 11 Subpages)"]
    Subpages --> AdmissionsSub["AdmissionsPage > AdmissionApplicationForm"]
    Subpages --> GallerySub["GalleryPage > AccordionGallery + PhotoWall + Lightbox"]
    Subpages --> FacilitiesSub["FacilitiesPage > HeroCollage + FacilityRow + Lightbox"]
```

### Website Navigation & Routing Flow

```mermaid
flowchart LR
    Trigger["User Click (Header / Menu / Search / Drawer / Footer / Page CTA)"] --> Dispatcher["handleNavigateAction(item)"]
    Dispatcher -->|"item.action"| ActionSwitch{"Action Type"}
    ActionSwitch -->|"admission"| OpenAdm["Open AdmissionModal"]
    ActionSwitch -->|"visit"| OpenVis["Open VisitModal"]
    ActionSwitch -->|"erp-*"| OpenErp["Open ErpLoginModal (parent/student/staff)"]
    ActionSwitch -->|"whats-new"| OpenWN["Open WhatsNewDrawer"]

    Dispatcher -->|"item.href"| ExtCheck{"item.external?"}
    ExtCheck -->|"true"| WinOpen["window.open(_blank, noopener, noreferrer)"]
    ExtCheck -->|"false"| LocAssign["window.location.href = item.href"]

    Dispatcher -->|"item.to"| HashCheck{"Same Path + #hash?"}
    HashCheck -->|"true"| SmoothScroll["element.scrollIntoView(smooth)"]
    HashCheck -->|"false"| RouterNav["navigate(item.to) -> ScrollToTop"]
```

### Frontend Data Flow Diagram (Forms & Media)

```mermaid
flowchart TD
    StaticJS["Static JS Files (src/data/*.js)"] -->|"Read-only ES imports"| UI["Pages & Components"]
    StaticMedia["Static Media (src/assets/* & public/*)"] -->|"Vite asset URLs & /public paths"| UI

    UI -->|"AdmissionsPage Form / AdmissionModal / VisitModal / ComeAndSeeCta"| Mailto["Build mailto:rkps.gzb@gmail.com URI"]
    Mailto -->|"window.location.href"| EmailClient["Visitor's Local Email App"]

    UI -->|"ContactPage Form"| ContactMail["mailto: SCHOOL_INFO.email (rkps.gzb@gmail.com) + canvas-confetti"]
    UI -->|"ErpLoginModal"| FakeAuth["React State Simulated Auth (1.5s timeout close)"]
```

---

## SECTION 04: Complete Project Directory Structure

### Repository & Application Tree

```text
rkps/                                  # Git repository root (https://github.com/floydschoolhq/rkps.git)
├── .git/                              # Git metadata
├── README.md                          # Brief repo notes / checklist
├── documentation/
│   └── technical/                     # Generated technical documentation suite
└── main/                              # Active Vite + React frontend application root
    ├── .gitignore                     # Ignores logs, node_modules, dist, editor files, .vercel
    ├── index.html                     # HTML entry document & Google Fonts loader
    ├── package.json                   # Project manifest, scripts, and dependencies
    ├── package-lock.json              # Locked npm dependency tree
    ├── postcss.config.js              # PostCSS plugins (tailwindcss, autoprefixer)
    ├── tailwind.config.js             # Custom screens, SAS colors, fonts, transitions
    ├── vercel.json                    # Vercel build/output config & SPA rewrite
    ├── vite.config.js                 # Vite React plugin, port 5175, @ and @assets aliases
    ├── public/                        # Static files served verbatim at /
    │   ├── fee-structure.pdf          # Downloadable Fee Structure 2027-28 PDF (75,882 B)
    │   ├── SCAN_20261009_082427092.pdf# Unreferenced scanned PDF (539,187 B)
    │   ├── imp docs/                  # CBSE Mandatory Disclosure documents (13 files)
    │   ├── photo/                     # Story JPEGs (story-01..32), logo, video posters, unreferenced images
    │   └── videos/                    # Student stories, parent reviews, and principal video (9 MP4s)
    └── src/                           # Frontend source code
        ├── main.jsx                   # ReactDOM root mount
        ├── App.jsx                    # Router, AppShell, routes, global action dispatcher, modals
        ├── index.css                  # Tailwind layers, CSS vars, SAS animations, reduced-motion, utilities
        ├── assets/                    # Vite-processed media assets (~19.96 MB)
        │   ├── floyd/                 # Floyd School logo & 3 step images
        │   ├── photos/                # 19 campus/leadership WebPs (13 used, 6 unused)
        │   ├── slides/                # Hero video (1.mp4) and 2 unreferenced PNGs (2.png, 4.png)
        │   ├── toppers/               # 6 Class X 2025 topper WebPs (imported in rkpsData.js)
        │   └── *.png / *.webp / *.jpg / *.pdf
        ├── components/                # Shared & homepage components
        │   ├── modals/                # AdmissionModal.jsx, ErpLoginModal.jsx, VisitModal.jsx
        │   ├── ui/                    # PageHero.jsx, TabStrip.jsx, Portrait.jsx*, SnapSlider.jsx*, VideoModal.jsx*
        │   ├── AccordionGallery.jsx   # GSAP 3D flex accordion gallery
        │   ├── AccordionGallery.css   # Styles for AccordionGallery
        │   ├── AdmissionApplicationForm.jsx # 7-part (A-G) mailto admission form
        │   ├── ComeAndSeeCta.jsx      # Homepage CTA + Quick Admission Enquiry form
        │   ├── CorePillars.jsx        # "The RKPS Way" 3-pillar section
        │   ├── CountUp.jsx            # GSAP ScrollTrigger numeric stat counter
        │   ├── FloydSchool.jsx        # Technology partner showcase with expanding cards
        │   ├── Footer.jsx             # Institutional 2-column + legal row footer
        │   ├── Header.jsx             # Sticky header, search overlay, split mega-menu
        │   ├── Hero.jsx               # Full-viewport video/image hero carousel
        │   ├── LearningStages.jsx     # 4-stage tabbed academic showcase
        │   ├── LifeAtRkps.jsx         # Student video reel + parallax memory wall wrapper
        │   ├── MemoriesParallaxGallery.jsx # 4-column opposing-scroll photo grid
        │   ├── PreparedForFuture.jsx  # Parent video testimonials section
        │   ├── ScrollToTop.jsx        # Route/hash scroll manager + ScrollTrigger refresh
        │   ├── StudentTestimonials.jsx# 9:16 video reel carousel (used for students & parents)
        │   ├── WhatsNewDrawer.jsx     # Left-docked announcements & quick-actions drawer
        │   └── WhyChooseRkps.jsx      # 5-tab overlapping institutional showcase card
        ├── data/                      # Hardcoded static data modules
        │   ├── disclosureData.js      # CBSE Appendix IX tables & document links
        │   ├── navigationData.js      # Mega-menu categories, portals, popular searches, search index
        │   ├── rkpsData.js            # School metadata, hero, pillars, tabs, stages, toppers, stories, videos, Floyd
        │   └── tcData.js              # Transfer Certificate sessions (currently empty arrays)
        ├── hooks/                     # Custom React hooks
        │   ├── useBodyScrollLock.js   # Reference-counted body overflow lock for modals
        │   ├── useInView.js           # GSAP ScrollTrigger section & SplitText headline reveal
        │   └── useOnScreen.js         # Bidirectional IntersectionObserver for video play/pause
        ├── lib/                       # Utility modules
        │   ├── gsap.js                # GSAP plugin registration, reduced-motion check, word splitter
        │   └── playWithSound.js       # Autoplay-with-sound fallback & gesture unmute helper
        └── pages/                     # Route-level page components (12 total)
            ├── HomePage.jsx
            ├── VisionMissionPage.jsx
            ├── SchoolLegacyPage.jsx
            ├── PrincipalsDeskPage.jsx
            ├── DirectorsDeskPage.jsx
            ├── FacilitiesPage.jsx
            ├── AdmissionsPage.jsx
            ├── DownloadsPage.jsx
            ├── TransferCertificatesPage.jsx
            ├── MandatoryDisclosurePage.jsx
            ├── GalleryPage.jsx
            └── ContactPage.jsx
```

*\*Note: `Portrait.jsx`, `SnapSlider.jsx`, and `VideoModal.jsx` exist in `main/src/components/ui/` but are currently unimported anywhere in the application.*

### Directory & File Responsibilities
- **`main/src/data/`**: Acts as the single static content store replacing a CMS/database. Updating school stats, gallery photos, TCs, or disclosure tables requires editing these JS files.
- **`main/src/hooks/` & `main/src/lib/`**: Encapsulate scroll animation choreography (`useInView`, `gsap.js`), viewport visibility tracking (`useOnScreen`), stacked modal scroll locking (`useBodyScrollLock`), and browser autoplay policy handling (`playWithSound.js`).
- **`main/src/components/modals/`**: Houses overlay dialogs triggered globally via `AppShell`.

---

## SECTION 05: Complete Website Page Documentation

### Complete Page Inventory Table

| # | Page Name | Route | Loading | Source File |
| :--- | :--- | :--- | :--- | :--- |
| 1 | Home Page | `/` (and `*` fallback) | Eager | [HomePage.jsx](file:///c:/Users/shans/OneDrive/Desktop/rkps/rkps/main/src/pages/HomePage.jsx) |
| 2 | Vision & Mission | `/vision-mission` | Lazy (`React.lazy`) | [VisionMissionPage.jsx](file:///c:/Users/shans/OneDrive/Desktop/rkps/rkps/main/src/pages/VisionMissionPage.jsx) |
| 3 | School Legacy (History) | `/school-legacy` | Lazy (`React.lazy`) | [SchoolLegacyPage.jsx](file:///c:/Users/shans/OneDrive/Desktop/rkps/rkps/main/src/pages/SchoolLegacyPage.jsx) |
| 4 | Principal's Desk | `/principals-desk` | Lazy (`React.lazy`) | [PrincipalsDeskPage.jsx](file:///c:/Users/shans/OneDrive/Desktop/rkps/rkps/main/src/pages/PrincipalsDeskPage.jsx) |
| 5 | Director's Desk | `/directors-desk` | Lazy (`React.lazy`) | [DirectorsDeskPage.jsx](file:///c:/Users/shans/OneDrive/Desktop/rkps/rkps/main/src/pages/DirectorsDeskPage.jsx) |
| 6 | Campus & Facilities | `/facilities` | Lazy (`React.lazy`) | [FacilitiesPage.jsx](file:///c:/Users/shans/OneDrive/Desktop/rkps/rkps/main/src/pages/FacilitiesPage.jsx) |
| 7 | Admissions 2027–28 | `/admissions` | Lazy (`React.lazy`) | [AdmissionsPage.jsx](file:///c:/Users/shans/OneDrive/Desktop/rkps/rkps/main/src/pages/AdmissionsPage.jsx) |
| 8 | Fee Structure & Curriculum (Downloads) | `/downloads` | Lazy (`React.lazy`) | [DownloadsPage.jsx](file:///c:/Users/shans/OneDrive/Desktop/rkps/rkps/main/src/pages/DownloadsPage.jsx) |
| 9 | Transfer Certificates | `/transfer-certificates` | Lazy (`React.lazy`) | [TransferCertificatesPage.jsx](file:///c:/Users/shans/OneDrive/Desktop/rkps/rkps/main/src/pages/TransferCertificatesPage.jsx) |
| 10 | School Information & Disclosures | `/mandatory-disclosure` | Lazy (`React.lazy`) | [MandatoryDisclosurePage.jsx](file:///c:/Users/shans/OneDrive/Desktop/rkps/rkps/main/src/pages/MandatoryDisclosurePage.jsx) |
| 11 | Photo & Media Gallery | `/gallery` | Lazy (`React.lazy`) | [GalleryPage.jsx](file:///c:/Users/shans/OneDrive/Desktop/rkps/rkps/main/src/pages/GalleryPage.jsx) |
| 12 | Contact Us | `/contact` | Lazy (`React.lazy`) | [ContactPage.jsx](file:///c:/Users/shans/OneDrive/Desktop/rkps/rkps/main/src/pages/ContactPage.jsx) |

### Detailed Per-Page Breakdown

1. **Home Page (`/`)** — `main/src/pages/HomePage.jsx`
   - **Purpose:** Primary institutional landing experience showcasing ethos, stats, academic stages, Floyd partnership, parent/student reviews, photo memories, and quick enquiry.
   - **Main Sections & Components:** `Hero` (`#hero`), `CorePillars` (`#pillars`), `WhyChooseRkps` (`#why-choose`), `LearningStages` (`#stages`), `FloydSchool` (`#floyd-school`), `PreparedForFuture` (`#future`), `LifeAtRkps` (`#life`), `ComeAndSeeCta` (`#enquiry`).
   - **Interactive Functionality:** Auto-advancing hero video/photo carousel with mute toggle; 5-tab `WhyChooseRkps` slider with embedded Principal video and animated `CountUp` stats; 4-tab `LearningStages` auto-advancing switcher; interactive expanding `FloydSchool` step cards; swipeable 9:16 parent & student video reel carousels; quick enquiry `mailto:` form; triggers for `AdmissionModal` and `VisitModal`.
   - **External Links:** `https://floydschool.in/school-partnerships`, Instagram (`https://instagram.com/rkpsgzb`), Facebook (`https://facebook.com/rkpsgzb`).
   - **Responsive Behavior:** Full `100svh` hero with `short` landscape phone adjustments; mobile shows 2 of 4 stats in `WhyChooseRkps`; `MemoriesParallaxGallery` shows 2 columns on `<lg` and 4 on `lg+`; `TabStrip` becomes horizontally scrollable `<lg`.

2. **Vision & Mission (`/vision-mission`)** — `main/src/pages/VisionMissionPage.jsx`
   - **Purpose:** Present school vision, mission, Sanskrit motto ("विद्या ददाति विनयं"), 6 core values, leadership quotes, and admission CTA.
   - **Components Used:** `PageHero`, `Link`.
   - **Interactive Functionality:** Links to `/directors-desk`, `/principals-desk`, `/contact`, and `onOpenAdmission` modal trigger.
   - **Responsive Behavior:** 2-column split on `lg+` for Vision/Mission; grid rows for 6 core values; 2-column leader figures on `md+`.

3. **School Legacy (`/school-legacy`)** — `main/src/pages/SchoolLegacyPage.jsx`
   - **Purpose:** Present school history since 2004 via an alternating photo timeline (`MILESTONES`: 2004, 2005, 2012, 2018, 2024).
   - **Components Used:** `PageHero`, `Link`.
   - **Interactive Functionality:** Scroll-triggered `data-reveal` timeline rows, `onOpenAdmission` button, link to `/vision-mission`.
   - **Responsive Behavior:** Single-column stacked timeline on mobile/tablet; alternating 12-column zig-zag layout (`lg:order-1` / `lg:order-2`) on desktop.

4. **Principal's Desk (`/principals-desk`)** — `main/src/pages/PrincipalsDeskPage.jsx`
   - **Purpose:** Profile and 4-paragraph editorial letter from Principal Dr. Rupa Rani Tyagi (M.A., B.Ed., Ph.D.).
   - **Components Used:** `PageHero`, `Link`.
   - **Interactive Functionality:** Links to `/contact` and `onOpenAdmission` modal trigger.
   - **Responsive Behavior:** Stacked card + letter `<lg`; 5/7 column split on `lg+`.

5. **Director's Desk (`/directors-desk`)** — `main/src/pages/DirectorsDeskPage.jsx`
   - **Purpose:** Profile and 4-paragraph editorial letter from Founder & Managing Director Mr. Satish Yadav.
   - **Components Used:** `PageHero`, `Link`.
   - **Interactive Functionality:** Links to `/contact` and `onOpenAdmission` modal trigger.
   - **Responsive Behavior:** Stacked card + letter `<lg`; 5/7 column split on `lg+`.

6. **Campus & Facilities (`/facilities`)** — `main/src/pages/FacilitiesPage.jsx`
   - **Purpose:** Showcase 6 facility areas (`#campus`, `#classrooms`, `#library`, `#labs`, `#ground`, `#auditorium`), dual opposing photo marquee strips, and campus visit/admission CTAs.
   - **Components Used:** `PageHero`, internal `HeroCollage`, `PhotoRow`, `Photo`, `Lightbox`, `FacilityRow`.
   - **Interactive Functionality:** Anchor nav bar; GSAP clip-path/zoom scroll reveals; click-to-enlarge `Lightbox` with keyboard arrow/Escape support; `onOpenVisit` and `onOpenAdmission` triggers; `tel:9810624925`.
   - **Responsive Behavior:** Mobile hides `HeroCollage` (shows single photo backdrop via `PageHero`); facility photo grid uses 2 columns on mobile and 3-column spanning layout on `lg+`.

7. **Admissions (`/admissions`)** — `main/src/pages/AdmissionsPage.jsx`
   - **Purpose:** Complete 2027–28 admissions hub: quick facts, jump navigation, 7-part online application form (`#apply-online`), age eligibility table (`#eligibility`), monthly tuition fees (`#fees`), required documents checklist (`#documents`), and FAQ accordion (`#faq`).
   - **Components Used:** `PageHero`, `AdmissionApplicationForm`, internal `SectionHead`.
   - **Interactive Functionality:** In-page hash jump pills; interactive 7-part form (`mailto:` launch); downloadable `/fee-structure.pdf`; expandable FAQ accordion (`useState(0)`); `tel:9810624925`.
   - **External Links:** `/fee-structure.pdf` (opened in `_blank`), `tel:9810624925`.
   - **Responsive Behavior:** Mobile eligibility table collapses Admission Basis into a sub-line under Age; 1-column form labels/inputs stacking to 2-column grid on `sm+` and 3/9 split inside `Part` on `lg+`.

8. **Downloads (`/downloads`)** — `main/src/pages/DownloadsPage.jsx`
   - **Purpose:** Provide downloadable Fee Structure 2027–28 PDF and searchable/filterable overview of CBSE curriculum stages.
   - **Components Used:** `PageHero`, internal `SectionHeading`, `RequestLink`.
   - **Interactive Functionality:** Category tabs (`All`, `Fee Structure`, `Curriculum`) with counts; live text search input filtering curriculum items and fee section; Preview (`target="_blank"`) and Download (`download="RKPS_Fee_Structure_2027-28.pdf"`) links for `/fee-structure.pdf`; curriculum items link to `/contact` ("Request a copy" — no PDFs attached).
   - **Responsive Behavior:** Toolbar stacks tabs and search `<md`, aligns horizontally `md+`.

9. **Transfer Certificates (`/transfer-certificates`)** — `main/src/pages/TransferCertificatesPage.jsx`
   - **Purpose:** Session-wise directory (2017–18 to 2024–25) of Transfer Certificates plus 3-step withdrawal instructions.
   - **Components Used:** `PageHero`, reads `TC_SESSIONS` from `tcData.js`.
   - **Interactive Functionality:** Search input (filters by student name, admission number, or class) and session filter pills. Currently all 8 sessions have `records: []`, rendering empty-state messages (`"Certificates for this session will be published soon."`).
   - **Responsive Behavior:** Horizontally scrollable table wrapper (`overflow-x-auto` with `min-w-[640px]`) when records exist; 3-column steps collapse to 1 column `<md`.

10. **Mandatory Disclosure (`/mandatory-disclosure`)** — `main/src/pages/MandatoryDisclosurePage.jsx`
    - **Purpose:** Publish CBSE Appendix IX Mandatory Public Disclosure sections A through E (General Info, Documents, Academics, Staff, Infrastructure).
    - **Components Used:** `PageHero`, internal `SectionHeading`, `Table`, `Value`, `InfoTable`, `DocTable`.
    - **Interactive Functionality:** View (`target="_blank"`) and Download (`download`) links for uploaded files in `/public/imp docs/`; `mailto:` link for school email; YouTube inspection video link in Section E (`https://www.youtube.com/watch?v=mee3Afu_Z_k`). Annual Academic Calendar has no `file` property and displays `"To be uploaded"`.
    - **Responsive Behavior:** Horizontally scrollable tables (`min-w-[560px]`) on small screens.

11. **Gallery (`/gallery`)** — `main/src/pages/GalleryPage.jsx`
    - **Purpose:** Showcase campus photography via a 6-panel featured accordion and a 32-photo masonry wall with full-screen lightbox.
    - **Components Used:** `PageHero`, `AccordionGallery`, internal `PhotoWall`, `GalleryTile`, `useColumnCount`.
    - **Interactive Functionality:** Hover/click/keyboard 3D accordion (`AccordionGallery`); IntersectionObserver curtain-lift + sheen reveal per tile; full-screen photo viewer with keyboard arrows, Escape, and touch swipe (`>50px`).
    - **Responsive Behavior:** `AccordionGallery` switches from horizontal flex to vertical accordion `<=640px`; `PhotoWall` uses 2 columns `<768px` and 3 columns (with GSAP middle-column scrub parallax) `>=768px`.

12. **Contact (`/contact`)** — `main/src/pages/ContactPage.jsx`
    - **Purpose:** Display campus address, telephone, email, office hours, WhatsApp/Call actions, enquiry form, and Google Maps embed.
    - **Components Used:** `PageHero`, `confetti` from `canvas-confetti`, `SCHOOL_INFO` from `rkpsData.js`.
    - **Interactive Functionality:** Form validation (`parentName` and `phone` required), on submit opens a pre-filled `mailto:${SCHOOL_INFO.email}` (`rkps.gzb@gmail.com`) email with all six form fields, fires celebratory confetti, and shows a "One more step: press Send" screen explaining that the enquiry reaches the school only after the visitor sends that email; WhatsApp (`https://wa.me/919310300600`), `tel:+919310300600`, `mailto:rkpshelpdesk@gmail.com`; interactive Google Maps `<iframe>`.
    - **Responsive Behavior:** 1-column stack `<lg`, 5/7 split `lg+`.

---

## SECTION 06: Component Documentation

### Shared / Global Components

| Component | File Path | Purpose | Key Props | State / Hooks | Dependencies | Reusability |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `Header` | `src/components/Header.jsx` | Smart sticky header, portals dropdown, slide-down live search overlay, 2-column desktop / accordion mobile mega-menu | `onNavigateAction` | `isScrolled`, `isHidden`, `menuOpen`, `activeCategoryId`, `mobileExpandedId`, `portalsOpen`, `searchOpen`, `searchQuery`; `ScrollTrigger` | `react-router-dom`, `gsap`, `lucide-react`, `navigationData.js` | App-wide singleton |
| `Footer` | `src/components/Footer.jsx` | Institutional identity, social icons, campus contact details, legal & disclosure links | `onNavigateAction` (unused inside Footer; uses `<Link>`/`<a>`) | None | `react-router-dom`, `lucide-react`, `rkpsData.js` | App-wide singleton |
| `WhatsNewDrawer` | `src/components/WhatsNewDrawer.jsx` | Left slide-out announcements & quick-action drawer | `isOpen`, `onClose`, `onNavigateAction` | Escape key `useEffect` | `lucide-react` | App-wide singleton |
| `ScrollToTop` | `src/components/ScrollToTop.jsx` | Scrolls to top on route change, retries hash scroll for lazy subpages, refreshes `ScrollTrigger` | None | `useLocation`, `useEffect` | `react-router-dom`, `lib/gsap.js` | App-wide singleton |
| `PageHero` | `src/components/ui/PageHero.jsx` | Shared subpage dark-navy hero with breadcrumbs, GSAP `SplitText` reveal, optional photo/collage, and `revealPageBelow` batch scroll animation | `crumbs`, `kicker`, `title`, `accent`, `subtitle`, `image`, `photoShape`, `widePhoto`, `photoPosition`, `children`, `media` | `heroRef`, `useLayoutEffect` | `react-router-dom`, `lucide-react`, `lib/gsap.js`, `logo.jpg` | High (used by all 11 subpages) |
| `TabStrip` | `src/components/ui/TabStrip.jsx` | Swipeable horizontal tab bar `<1024px` with dynamic edge fade arrows and active tab centering | `children`, `activeIndex`, `className`, `wrapperClassName`, `tone`, `fadeClass`, `style` | `edges`, `trackRef`, `mounted`, `ResizeObserver` | `lucide-react` | High (used in `LearningStages`) |
| `CountUp` | `src/components/CountUp.jsx` | Animates numeric part of formatted strings (`15,000+`, `85%`, `8.5`) from 0 on scroll | `value`, `duration`, `className` | `ref`, `useLayoutEffect` (writes directly to `el.textContent`) | `lib/gsap.js` | High (used in `WhyChooseRkps`) |
| `StudentTestimonials` | `src/components/StudentTestimonials.jsx` | 9:16 portrait video reel carousel with center active player, side preview cards, touch swipe, and controls | `className`, `items`, `eyebrow`, `label`, `noun`, `light`, `volume` | `activeIndex`, `playing`, `muted`, `time`, `inView`, touch refs, `IntersectionObserver` | `rkpsData.js`, `lib/gsap.js`, `lib/playWithSound.js`, `lucide-react` | High (used in `LifeAtRkps` & `PreparedForFuture`) |
| `MemoriesParallaxGallery` | `src/components/MemoriesParallaxGallery.jsx` | 4-column opposing-scroll parallax photo backdrop with centered overlay heading and CTA | `items`, `eyebrow`, `title`, `darkSurface`, `ctaTo`, `ctaLabel` | `columns` (`useMemo`), `useLayoutEffect` GSAP scrub | `react-router-dom`, `lib/gsap.js`, `lucide-react` | High (configurable props; used in `LifeAtRkps`) |
| `AccordionGallery` | `src/components/AccordionGallery.jsx` | 3D flex-grow & tilt image accordion with parallax media drift and GSAP transitions | `items`, `defaultIndex`, `accentColor`, `overlayColor`, `textColor`, `height`, `gap`, `radius`, `expandRatio`, `orientation`, `duration`, `ease`, `parallax`, `tilt`, `stagger`, `trigger`, `showLabels`, `grayscale`, `className` | `active`, `ResizeObserver`, GSAP `tlRef` | `gsap`, `AccordionGallery.css` | High (configurable; used in `GalleryPage`) |
| `AdmissionModal` | `src/components/modals/AdmissionModal.jsx` | Quick popup admission form submitting via `mailto:rkps.gzb@gmail.com` | `isOpen`, `onClose` | `form`, `done`, `useBodyScrollLock`, Escape listener | `useBodyScrollLock`, `lucide-react` | Global modal |
| `VisitModal` | `src/components/modals/VisitModal.jsx` | Campus tour scheduler modal submitting via `mailto:rkps.gzb@gmail.com` | `isOpen`, `onClose` | `date`, `time`, `name`, `phone`, `campus`, `submitted`, `useBodyScrollLock` | `useBodyScrollLock`, `lucide-react` | Global modal |
| `ErpLoginModal` | `src/components/modals/ErpLoginModal.jsx` | Role-switched (Parent/Student/Faculty) simulated ERP login dialog | `isOpen`, `onClose`, `initialRole` | `role`, `userId`, `password`, `loggedIn`, `showForgot`, `useBodyScrollLock` | `useBodyScrollLock`, `lucide-react` | Global modal |

### Unused UI Components (Present in Codebase, Not Imported)
- `Portrait` (`src/components/ui/Portrait.jsx`): Image component with school crest + initials fallback when `src` is omitted.
- `SnapSlider` (`src/components/ui/SnapSlider.jsx`): CSS scroll-snap carousel with left/right arrows and `ResizeObserver`.
- `VideoModal` (`src/components/ui/VideoModal.jsx`): Fullscreen 9:16 popup video modal with Escape/backdrop close.

### Home Page & Admissions-Specific Components

| Component | File Path | Purpose | Props | State / Hooks |
| :--- | :--- | :--- | :--- | :--- |
| `Hero` | `src/components/Hero.jsx` | Full-viewport video/photo hero carousel with parallax scrub and word-mask title reveal | `onNavigateAction`, `onScrollToStages` | `currentSlide`, `isMuted`, `loaded` Set; `useOnScreen`, `playWithSound`, GSAP |
| `CorePillars` | `src/components/CorePillars.jsx` | 3-column "The RKPS Way" ethos section with rolling crest entrance and watermark drift | None | `useInView`, GSAP `ScrollTrigger` |
| `WhyChooseRkps` | `src/components/WhyChooseRkps.jsx` | Overlapping dark-navy card with 5 auto-advancing tabs, embedded Principal video, photo crossfade, and 4 stats | None | `activeTabIdx`, `videoMuted`, `photo`, `useInView`, `useOnScreen` |
| `LearningStages` | `src/components/LearningStages.jsx` | 4-stage tabbed academic showcase with GSAP sliding tab bar, auto-advance, and cross-sliding photo | None | `stage`, `onScreen`, `useInView`, `ResizeObserver`, GSAP |
| `FloydSchool` | `src/components/FloydSchool.jsx` | Technology partner header + 3 interactive expanding step cards | None | `active`, `useInView` |
| `PreparedForFuture` | `src/components/PreparedForFuture.jsx` | CBSE Class X readiness header + `StudentTestimonials` configured for `PARENT_VIDEOS` | None | `useInView` |
| `LifeAtRkps` | `src/components/LifeAtRkps.jsx` | "What's Your Story?" header, social pills, `StudentTestimonials`, and `MemoriesParallaxGallery` | None | `useInView` |
| `ComeAndSeeCta` | `src/components/ComeAndSeeCta.jsx` | Closing homepage CTA with Visit/Apply buttons and Quick Admission Enquiry form (`mailto:`) | `onOpenAdmission`, `onOpenVisit` | `formData`, `submitted`, `useInView` |
| `AdmissionApplicationForm` | `src/components/AdmissionApplicationForm.jsx` | Comprehensive 7-section (A–G) admission form matching printed school layout (`mailto:`) | None | `f` (39 fields), `sent` |

---

## SECTION 07: Features and Functionality

### Feature Implementation Matrix

| Feature | Implementation Status | Source Location | Technical Mechanism & Limitations |
| :--- | :--- | :--- | :--- |
| **Sticky Smart Header** | **Fully Implemented** | `Header.jsx` | Turns white after `scrollY > 40`, hides on scroll down past `220px`, reveals on scroll up using GSAP `ScrollTrigger`. |
| **2-Column Split Mega-Menu & Mobile Accordion** | **Fully Implemented** | `Header.jsx`, `navigationData.js` | Desktop hover/click/focus updates `activeCategoryId`; `<lg` renders CSS `grid-template-rows` accordion. |
| **Client-Side Live Search Overlay** | **Fully Implemented** | `Header.jsx`, `navigationData.js` | Substring match against `SEARCH_INDEX` (`title`, `category`, `keywords`) with popular searches & quick links. |
| **Left-Docked "What's New?" Drawer & "Apply Now" Tab** | **Fully Implemented** (Static content) | `WhatsNewDrawer.jsx`, `App.jsx` | Slide-out drawer with hardcoded announcements/quick links; vertical rotated "Apply Now" tab navigates to `/admissions#apply-online`. |
| **Hero Video/Photo Slider** | **Fully Implemented** | `Hero.jsx`, `rkpsData.js` | 4 slides (1 MP4 + 3 images), 6.5s interval, progressive preload of current+next, parallax scrub, autoplay-with-sound gesture unmute. |
| **5-Tab "Reasons to Soar" Card** | **Fully Implemented** | `WhyChooseRkps.jsx`, `rkpsData.js` | Auto-advances every 3s/7s (or `onEnded` for Principal video), `CountUp` stats, multi-photo crossfade. |
| **4-Stage Academic Switcher** | **Fully Implemented** | `LearningStages.jsx`, `rkpsData.js` | 5s viewport-aware auto-advance, arrow-key accessible tabs, GSAP sliding underline & image parallax. |
| **Floyd School Partner Showcase** | **Fully Implemented** | `FloydSchool.jsx`, `rkpsData.js` | 3 flex-grow desktop / accordion mobile step cards; external link to `floydschool.in/school-partnerships`. |
| **9:16 Video Reel Carousels** | **Fully Implemented** | `StudentTestimonials.jsx`, `PreparedForFuture.jsx`, `LifeAtRkps.jsx` | Viewport-aware autoplay (`IntersectionObserver`), play/pause, mute/unmute, fullscreen, swipe & arrow navigation. |
| **Parallax Photo Memory Wall** | **Fully Implemented** | `MemoriesParallaxGallery.jsx` | 4 columns with opposing GSAP scrub travel (`[-36%, -4%]`) and lazy-loaded tiles linking to `/gallery`. |
| **Gallery Accordion + Masonry Wall + Lightbox** | **Fully Implemented** | `GalleryPage.jsx`, `AccordionGallery.jsx` | 6-item 3D accordion, 32-photo aspect-ratio-preserving masonry wall with curtain reveal, swipeable/keyboard lightbox. |
| **Facilities Showcase & Lightbox** | **Fully Implemented** | `FacilitiesPage.jsx` | 6 anchor-linked facility sections, dual opposing CSS marquee strips, modal photo lightbox. |
| **Online Admission Forms (`mailto:`-backed)** | **Externally Dependent (`mailto:`)** | `AdmissionApplicationForm.jsx`, `AdmissionModal.jsx`, `ComeAndSeeCta.jsx` | Formats entered fields into `mailto:rkps.gzb@gmail.com?subject=...&body=...`. Relies on visitor having a configured email client; file pickers in `AdmissionApplicationForm` only include filenames and instruct the parent to manually attach the 3 photos. |
| **Campus Visit Scheduler** | **Externally Dependent (`mailto:`)** | `VisitModal.jsx` | Opens `mailto:rkps.gzb@gmail.com` with selected campus, date, and time. |
| **Contact Page Enquiry Form** | **Externally Dependent (`mailto:`)** | `ContactPage.jsx` | Opens `mailto:rkps.gzb@gmail.com` (`SCHOOL_INFO.email`) with the enquiry pre-filled, fires `canvas-confetti`, and asks the visitor to press Send. Relies on the visitor having a configured email client. |
| **WhatsApp & Direct Call Links** | **Externally Dependent** | `ContactPage.jsx`, `Footer.jsx`, `AdmissionsPage.jsx`, `FacilitiesPage.jsx` | `https://wa.me/919310300600` and `tel:` links. |
| **Google Maps Campus Embed** | **Externally Dependent** | `ContactPage.jsx` | Embedded Google Maps `<iframe>` centered on Pratap Vihar, Ghaziabad. *(Note: the embed place ID `0x390cf19b99999999:0x6a12b6f123456789` looks like a placeholder.)* |
| **Institutional ERP Login Modal** | **UI-Only (Simulated)** | `ErpLoginModal.jsx` | Accepts any non-empty ID and password, displays `"Authentication Successful!"`, and closes after `1500ms`. No backend authentication exists. |
| **Downloads & Curriculum Hub** | **Partially Implemented** | `DownloadsPage.jsx` | Fee Structure PDF (`/fee-structure.pdf`) previews/downloads cleanly; the 4 CBSE Curriculum cards have no attached PDFs and instead link to `/contact` ("Request a copy"). |
| **Transfer Certificates Directory** | **Partially Implemented (No Data)** | `TransferCertificatesPage.jsx`, `tcData.js` | Search and session filter UI are fully built, but all 8 sessions (`2017-18` to `2024-25`) have `records: []`. |
| **CBSE Mandatory Public Disclosure** | **Partially Implemented** | `MandatoryDisclosurePage.jsx`, `disclosureData.js` | Sections A–E render cleanly with 8 uploaded documents; Annual Academic Calendar is `"To be uploaded"`, and `RESULTS_CLASS_X` (containing `PENDING` rows) is defined in `disclosureData.js` but not rendered on the page. |

---

## SECTION 08: UI/UX and Design System

### Design Philosophy
The visual system is explicitly modeled on an institutional "SAS" (Singapore American School-inspired) design language referenced throughout code comments (`"SAS signature"`, `"SAS-style"`): bold uppercase display headlines (`Bebas Neue`), clean humanist body text (`DM Sans`), high-contrast deep navy surfaces paired with crimson and gold accents, curved asymmetric photo frames (`rounded-tl-[110px] rounded-br-[110px]`), and kinetic scroll choreography.

### Color Palette (Verified HEX Values)

| Token / Role | CSS Var / Tailwind (`sas.*`) | HEX Value | Usage |
| :--- | :--- | :--- | :--- |
| Primary Navy | `--navy` / `sas.navy` | `#0b2a63` | Primary brand dark surface, headings, buttons, borders |
| Navy Dark | `--navy-dark` / `sas.navyDark` | `#071f4c` | `PageHero`, `WhyChooseRkps`, `FacilitiesPage` bands |
| Navy Deep | `--navy-deep` / `sas.navyDeep` | `#052051` | `LifeAtRkps`, `WhatsNewDrawer` header |
| Navy Menu | `--navy-menu` | `#072761` | Split Mega-Menu drawer background |
| Primary Crimson | `--red` / `sas.red` | `#9b2335` | `index.html` selection, `AdmissionModal` accents |
| SAS Crimson | `--red-sas` | `#a22634` | `.btn-sas`, `"Apply Now"` tab, kickers, dual-tone headings |
| Crimson Dark | `--red-dark` / `sas.redDark` | `#7a1f2b` | Hover states on crimson buttons |
| Gold Accent | `--gold` / `sas.gold` | `#f0b429` | Header logo ring, `VisitModal` icon |
| Gold Light | `--gold-light` / `sas.goldLight` | `#faba28` | Primary dark-background accent text, rules, CTA buttons |
| Page Background | `--bg` | `#ffffff` | Default canvas |
| Alt Light Surface | `--alt` / `sas.alt` / Slate-50 | `#f6f6f6` / `#f8f9fa` | Alternating sections, subpage backgrounds |
| Body Text | `--tx` / `sas.tx` | `#2b2b2b` | Default readable copy |
| Muted Text | `--mu` / `sas.mu` | `#666666` | Secondary descriptions |
| Floyd Indigo / Violet / Magenta | Custom in `FloydSchool.jsx` & `index.css` | `#1e1b4b`, `#3f2fbf`, `#4f46e5`, `#7c3aed`, `#B854A2` | Partner section branding & gradient text |

### Typography
- **Display Font:** `'Bebas Neue', 'Oswald', Impact, 'Arial Narrow', sans-serif` (`h1`, `h2`, `.font-bebas`, `.heading-serif`). Configured with `letter-spacing: 0.03em`–`0.04em`, `line-height: 1.05`, and `font-synthesis-weight: none` in `src/index.css` to prevent synthetic bold smearing.
- **Body Font:** `'DM Sans', system-ui, -apple-system, 'Segoe UI', Arial, sans-serif` with `font-optical-sizing: auto`.
- **Scale Examples:**
  - Hero `h1`: `text-5xl sm:text-7xl md:text-8xl lg:text-9xl short:text-5xl`
  - Subpage `PageHero h1`: `text-5xl sm:text-6xl lg:text-7xl xl:text-[5.5rem]`
  - Section `h2`: `text-4xl sm:text-5xl` to `text-5xl sm:text-7xl`
  - Body text: `text-sm` (`14px`) to `text-base sm:text-lg` (`16px–18px`).

### UI Primitives, Spacing, & Effects
- **Buttons:** Pill-shaped `.btn-sas`, `.btn-sas-outline`, `.btn-sas-ghost` (`rounded-full`, `px-7 py-3`, `hover:scale-105 active:scale-95`), plus sharp-edged rectangular buttons on `AdmissionsPage` / `AdmissionApplicationForm` (`h-11`/`h-12`).
- **Cards & Radius:** Generous rounding (`rounded-2xl`, `rounded-3xl`) and asymmetric organic frames (`rounded-tl-[110px] rounded-br-[110px]`, `lg:rounded-r-[120px]`).
- **Glass & Shadows:** `.glass-card` (`rgba(255,255,255,0.92)` + `backdrop-filter: blur(14px)`), deep navy ambient shadows (`shadow-[0_40px_80px_-20px_rgba(7,31,76,0.6)]`).
- **Animations & Transitions:** Custom easing `--sas-ease: cubic-bezier(0.34, 0.615, 0.4, 0.985)` (`400ms`, `420ms`, `600ms`, `800ms`), CSS keyframes (`sasMarquee`, `sasFadeIn`, `sasScaleUp`, `sasSlideUp`, `sasHeroZoom`, `galleryInRight`/`galleryInLeft`), and GSAP timelines.

---

## SECTION 09: Responsive Design

### Breakpoints Found in Source Code

| Breakpoint / Query | Source Location | Behavior |
| :--- | :--- | :--- |
| `< 640px` (`max-sm` / default) | `index.css` (`max-width: 639.98px`) | Forces `font-size: 16px !important` on inputs/selects/textareas to prevent iOS Safari focus zoom. |
| `<= 640px` | `AccordionGallery.css` | Converts horizontal flex 3D accordion into vertical stacked accordion (`height: 72px` collapsed, `220px` active). |
| `sm` (`640px+`) | Tailwind default | Increases typography, padding, shows full-width modal/menu labels, shows all 4 stat cards in `WhyChooseRkps` (`hidden sm:flex` on items 3–4). |
| `md` (`768px+`) | Tailwind default & `GalleryPage.jsx` (`(min-width: 768px)`) | Shows Header `PORTALS` button; switches `PhotoWall` from 2 columns to 3 columns; shows peeking side video cards in `StudentTestimonials`. |
| `< 1024px` (`max-lg`) | `index.css`, `TabStrip.jsx`, `Header.jsx` | Mega-menu uses accordion layout; `TabStrip` locks single-line horizontal scroll with left/right arrow overlays; Header shortens subtitle to `"Est. 2004 • CBSE"`. |
| `lg` (`1024px+`) | Tailwind default | Enables 2-column split Mega-Menu, 12-column `PageHero` photo/collage, 4-column `MemoriesParallaxGallery`, horizontal `FloydSchool` flex cards. |
| `xl` (`1280px+`) & `2xl` (`1536px+`) | Tailwind default | Expands container max-widths (`max-w-[1680px]` in `WhyChooseRkps`, `2xl:max-w-[1440px]` in `GalleryPage`) and Floyd media frames. |
| `short` (`(orientation: landscape) and (max-height: 500px)`) | `tailwind.config.js` | Custom media query for landscape phones: shrinks `Hero` `min-h` to `360px`, title to `text-5xl`, and `StudentTestimonials` active reel width to `190px`. |

### Known Responsive Observations
- `TabStrip` and `Header` handle narrow mobile widths cleanly, and `.modal-panel` uses `100svh` with `100vh` fallback so modals remain scrollable on mobile browsers with dynamic address bars.
- In `AdmissionsPage` (`Age Criteria`) and `MandatoryDisclosurePage` / `TransferCertificatesPage`, wide tables rely on horizontal scrolling (`overflow-x-auto`) on viewports narrower than `560px–640px`.

---

## SECTION 10: Routing and Navigation

- **Routing Library:** `react-router-dom` `^7.18.5` (`BrowserRouter`, `Routes`, `Route`).
- **SPA Fallback:** Vercel rewrite in `main/vercel.json` (`"source": "/(.*)", "destination": "/index.html"`) plus React Router `<Route path="*" element={<HomePage ... />} />`. *(Note: There is no dedicated 404 Not Found page; unknown paths render `HomePage` at that URL).*
- **Route Table:** `/` (Home), `/vision-mission`, `/school-legacy`, `/principals-desk`, `/directors-desk`, `/facilities`, `/admissions`, `/downloads`, `/transfer-certificates`, `/mandatory-disclosure`, `/gallery`, `/contact`, and `*`.
- **In-Page Hash Anchors:** `/#pillars`, `/#why-choose`, `/#stages`, `/#floyd-school`, `/#future`, `/#life`, `/#enquiry`, `/admissions#apply-online`, `/admissions#eligibility`, `/admissions#fees`, `/admissions#documents`, `/admissions#faq`, `/facilities#campus`, `/facilities#classrooms`, `/facilities#library`, `/facilities#labs`, `/facilities#ground`, `/facilities#auditorium`, `/downloads#fee-structure`, `/downloads#curriculum`, `/gallery#gallery-grid`.
- **External Links:** Social links (`facebook.com/rkpsgzb`, `instagram.com/rkpsgzb`, `youtube.com/@radhakrishnapublicschool5796`), YouTube inspection video (`youtube.com/watch?v=mee3Afu_Z_k`), Floyd School (`floydschool.in`, `floydschool.in/school-partnerships`), WhatsApp (`wa.me/919310300600`), `tel:`, `mailto:`, and static PDFs/images (`/fee-structure.pdf`, `/imp%20docs/*`).

---

## SECTION 11: External Integrations

| Service / Resource | Type | Location in Codebase | Purpose & Implementation |
| :--- | :--- | :--- | :--- |
| **Google Fonts** | Font CDN | `main/index.html` | Loads `Bebas Neue` and `DM Sans` stylesheets with `preconnect` hints. |
| **Google Maps** | Embedded `<iframe>` | `main/src/pages/ContactPage.jsx` | Displays Pratap Vihar, Ghaziabad map (`loading="lazy"`, `referrerPolicy="no-referrer-when-downgrade"`). |
| **WhatsApp (`wa.me`)** | Outbound URL | `main/src/pages/ContactPage.jsx` | `"WhatsApp Chat"` button links to `https://wa.me/919310300600`. |
| **Visitor Email Client (`mailto:`)** | Protocol URI | `AdmissionApplicationForm.jsx`, `AdmissionModal.jsx`, `VisitModal.jsx`, `ComeAndSeeCta.jsx`, `Footer.jsx`, `ContactPage.jsx`, `disclosureData.js` | Pre-populates email subject/body to `rkps.gzb@gmail.com`; `ContactPage` also shows a plain `mailto:rkpshelpdesk@gmail.com` contact link. |
| **Telephone (`tel:`)** | Protocol URI | `AdmissionsPage.jsx`, `FacilitiesPage.jsx`, `Footer.jsx`, `ContactPage.jsx`, `AdmissionApplicationForm.jsx` | Direct dial links to school numbers. |
| **Social Media & Partner Links** | Outbound URLs | `rkpsData.js`, `Footer.jsx`, `LifeAtRkps.jsx`, `FloydSchool.jsx`, `disclosureData.js` | Links to Facebook, Instagram, YouTube, and Floyd School (`floydschool.in`). |

**Explicit Confirmation:** There are **no** backend REST/GraphQL APIs, Formspree/EmailJS/Web3Forms endpoints, Google Analytics/Tag Manager scripts, Sentry/error trackers, or external CMS/database integrations anywhere in the codebase.

---

## SECTION 12: Asset Management

- **Total Asset Footprint:**
  - `main/src/assets/`: `19.96 MB` across 39 files (`photos/`, `toppers/`, `floyd/`, `slides/`, root portraits/logo/PDF).
  - `main/public/`: `152.61 MB` across 67 files (`imp docs/`, `photo/`, `videos/`, PDFs).
- **Logos & Favicon:**
  - Favicon: `<link rel="icon" type="image/jpeg" href="/photo/logo.jpg" />` in `main/index.html` (also unused `public/photo/favicon.svg`).
  - School crest: `src/assets/logo.jpg` (`41.6 KB`) and `/photo/logo.jpg` (`41.6 KB`).
- **Image Formats & Optimization:**
  - Active card/section photos in `src/assets/photos/`, `src/assets/toppers/`, and `src/assets/floyd/` are pre-converted `.webp` files (`12 KB – 260 KB`).
  - Campus story photos (`public/photo/story-01..32.jpeg`) are `.jpeg` (`95 KB – 503 KB`).
  - **Unreferenced heavy originals left in repo:** `admissions_students.png` (1.95 MB), `director.png` (1.83 MB), `principal.png` (1.93 MB), `Radha Krishna Public School Exterior.png` (2.43 MB), `slides/2.png` (2.30 MB), `slides/4.png` (2.30 MB), `public/photo/image.png` (1.88 MB), plus several unused `.webp`/`.jpeg`/`.pdf`/`.xlsx` files.
- **Videos:**
  - `src/assets/slides/1.mp4` (`5.30 MB`) — Hero slide 1 (bundled via Vite).
  - `public/videos/lv_0_20261013064420.mp4` (`50.12 MB`) — Principal's video in `WhyChooseRkps` (`preload="auto"`, `src` set only when `inView`).
  - `public/videos/parent-review-1..3.mp4` (`8.00 MB`, `16.33 MB`, `3.27 MB`) and `public/videos/lv_0_20261004212448..222631.mp4` (`11.58–15.77 MB` each; first 3 used in `STUDENT_TESTIMONIALS`).
- **Loading Strategies:**
  - `loading="lazy"` on below-the-fold gallery, timeline, Floyd step, and parallax images.
  - `Hero.jsx` defers rendering non-active slides until current or next (`loaded` Set).
  - `LearningStages.jsx` preloads all 4 stage images via `new Image()` + `img.decode()`.
  - `StudentTestimonials.jsx` uses `preload={active || !item.poster ? 'metadata' : 'none'}`.

---

## SECTION 13: Installation and Local Development Setup

### Prerequisites
- **Node.js:** Project runs on Node `v24.13.0` (recommended Node.js 20 LTS or newer; Vite 8 requires modern Node).
- **npm:** Verified with `11.6.2`.
- **Git:** Required to clone the repository.

### Setup Commands (Exact `main/package.json` Scripts)
```powershell
# 1. Clone the repository
git clone https://github.com/floydschoolhq/rkps.git
cd rkps/main

# 2. Install dependencies
npm install

# 3. Start local development server (runs Vite on http://localhost:5175)
npm run dev

# 4. Build production bundle (outputs to main/dist/)
npm run build

# 5. Preview production build locally
npm run preview
```

### Common Setup Errors
- **Running `npm` in the repo root (`rkps/`) instead of `rkps/main/`:** `package.json` resides inside `main/`, not the git root.
- **Port `5175` already in use:** Configured in `main/vite.config.js` (`server.port: 5175`); stop the conflicting process or pass `--port <port>`.
- **Large `public/videos/` transfer on slow connections or Windows OneDrive sync:** Over 152 MB of static videos/documents reside in `main/public/`.

---

## SECTION 14: Environment Configuration

**Verified Finding:** The project defines **zero** environment variables.
- No `.env`, `.env.local`, `.env.example`, or `.env.production` files exist in `rkps/` or `rkps/main/`.
- No `import.meta.env` or `process.env` references exist in any file under `main/src/`.
- All configuration (school email, phone numbers, social URLs, Floyd School link, disclosure data) is hardcoded in `main/src/data/*.js` and `main/src/pages/ContactPage.jsx`.

---

## SECTION 15: Build and Deployment Documentation

### Verified Configuration
- **Build System:** Vite `8.3.8` (powered by Rolldown bundler).
- **Build Command:** `npm run build` (executes `vite build` inside `main/`).
- **Output Directory:** `main/dist/`.
- **Observed Production Build (`npm run build` executed 2026-12-15):**
  - Transformed `2170` modules in `4.02s`.
  - Main JS chunk `dist/assets/index-BkxwfpfE.js`: `523.09 kB` (`170.22 kB` gzip) — triggers Vite's `> 500 kB` chunk warning.
  - Main CSS `dist/assets/index-DJkR6S-n.css`: `88.08 kB` (`15.14 kB` gzip) + `GalleryPage.css`: `2.98 kB` (`1.07 kB` gzip).
  - 11 lazy-loaded page chunks ranging from `5.10 kB` (`SchoolLegacyPage`) to `25.11 kB` (`AdmissionsPage`).
  - Total `main/dist/` size on disk (including copied `public/`): `160.17 MB`.
- **Hosting Provider & SPA Fallback (`main/vercel.json`):**
  - Configured for **Vercel** (`"framework": "vite"`, `"buildCommand": "npm run build"`, `"outputDirectory": "dist"`).
  - SPA fallback rewrite: `[{ "source": "/(.*)", "destination": "/index.html" }]`.

### Information Requiring Hosting-Dashboard Access (Not Verifiable from Repo)
- Vercel project Root Directory setting (must be set to `main` in the Vercel dashboard since `package.json` and `vercel.json` live under `main/`).
- Production deployment URL, custom DNS/domain bindings, SSL/HTTPS certificate provisioning, GitHub webhook/auto-deploy settings, and Vercel deployment history for rollbacks.

---

## SECTION 16: SEO Documentation

### Implemented Elements
- `<html lang="en">` and `<title>Radha Krishna Public School, Ghaziabad | CBSE Affiliated</title>` in `main/index.html`.
- `<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />`.
- Semantic HTML landmarks (`<header>`, `<main>`, `<footer>`, `<nav>`, `<section>`, `<article>`) and descriptive `alt` attributes on content images (empty `alt=""` with `aria-hidden="true"` on decorative images).
- Clean client-side URLs (`/admissions`, `/facilities`, `/mandatory-disclosure`, etc.) and internal `<Link>` graph.

### Missing SEO Elements & Recommendations
- **Missing `<meta name="description">`** in `main/index.html`.
- **Missing per-route `<title>` and meta descriptions** (all 12 routes share the single static `<title>` from `index.html`).
- **Missing Open Graph (`og:*`) and Twitter Card tags.**
- **Missing `<link rel="canonical">`.**
- **Missing `public/robots.txt` and `public/sitemap.xml`.**
- **Missing Schema.org JSON-LD** (`EducationalOrganization` / `School` structured data).
- **CSR-only rendering:** Content is injected into `#root` by React at runtime; pre-rendering or metadata injection would improve crawler indexing.

---

## SECTION 17: Frontend Performance

- **Observed Strengths:**
  - Route-level code splitting via `React.lazy()` keeps the 11 subpage bundles small (`5.10 kB – 25.11 kB` raw JS).
  - `Hero.jsx` progressively loads slide media (`currentSlide` and `next`), preventing eager download of all slides.
  - `WhyChooseRkps.jsx` sets the `50.12 MB` video `src` only once `inView` becomes true; `StudentTestimonials.jsx` uses `preload="none"` for inactive side reels that have posters.
  - GPU-composited properties (`transform`, `opacity`) are preferred for GSAP and CSS transitions; `prefers-reduced-motion` is respected.
- **Observed Bottlenecks & Risks:**
  - **Main JS bundle exceeds 500 kB (`523.09 kB` raw / `170.22 kB` gzip)** because `HomePage`, `Header`, `Footer`, `WhatsNewDrawer`, all modals, `rkpsData.js`, `react-router-dom`, and `gsap` (`ScrollTrigger` + `SplitText`) are all bundled into the entry chunk.
  - **Uncompressed large MP4s:** `public/videos/lv_0_20261013064420.mp4` (`50.12 MB`) and `parent-review-2.mp4` (`16.33 MB`) are served directly without adaptive streaming (HLS/DASH) or aggressive compression.
  - **Static topper images imported in `rkpsData.js`:** Even though `ALUMNI_TOPPERS` is never rendered, Vite emits all 6 topper `.webp` files into `dist/assets/`.
  - **Unreferenced `19+ MB` of `.png`/`.pdf`/`.mp4` files** inflate `public/` (`152.61 MB`) and `dist/` (`160.17 MB`).
  - **Font loading:** Google Fonts loads full variable weight ranges (`300..900` for DM Sans) over external HTTPS with `display=swap`.

---

## SECTION 18: Frontend Security

- **Secrets & Environment Variables:** No API keys, tokens, credentials, or `.env` files exist in the repository.
- **External Links:** All external `target="_blank"` links consistently include `rel="noopener noreferrer"`, mitigating reverse tabnabbing.
- **Form Handling & Validation:** Forms use controlled React state with HTML5 validation (`required`, `pattern`, `type="email"`). No `dangerouslySetInnerHTML`, `eval()`, or dynamic HTML injection exists anywhere in `main/src/`.
- **Security Limitations:**
  - **`ErpLoginModal.jsx` is a mock UI:** It accepts arbitrary credentials in plain browser memory and displays `"Authentication Successful!"` without authentication, session tokens, or authorization.
  - **HTML5 validation is client-side only:** `ContactPage` phone input lacks numeric pattern enforcement (unlike `ComeAndSeeCta` and `AdmissionApplicationForm`), and `AdmissionApplicationForm` collects sensitive PII (including 12-digit **Aadhaar Number**) and sends it unencrypted via `mailto:` plaintext email body to `rkps.gzb@gmail.com`.
  - **HTTPS & Security Headers:** Not enforced inside `main/vercel.json` (no CSP, HSTS, or `X-Frame-Options` headers defined in `vercel.json`; depends on Vercel platform defaults).
  - **Third-party script/embed surface:** Google Fonts CSS and Google Maps `<iframe>`.

---

## SECTION 19: Accessibility

- **Observed Strengths:**
  - Semantic landmarks (`<header>`, `<main>`, `<footer>`, `<nav aria-label="...">`, `<table>` with `<thead>`/`<th>`/`scope`).
  - `aria-label`, `aria-expanded`, `aria-hidden`, `aria-modal="true"`, `role="dialog"`, `role="tablist"`/`role="tab"`/`aria-selected`, and `role="region" aria-roledescription="carousel"` are thoughtfully used.
  - Keyboard support: `Escape` closes Header overlays, `WhatsNewDrawer`, modals, and lightboxes; `ArrowLeft`/`ArrowRight` navigate `LearningStages` tabs, `AccordionGallery`, and photo lightboxes.
  - Explicit `prefers-reduced-motion: reduce` support in `main/src/index.css`, `AccordionGallery.css`, `lib/gsap.js`, `Hero.jsx`, `useInView.js`, and `GalleryPage.jsx`.
  - `VideoModal` and `GalleryTile` include `focus-visible` rings; `useBodyScrollLock` prevents background scrolling behind modals.
- **Accessibility Gaps:**
  - Modals (`AdmissionModal`, `VisitModal`, `ErpLoginModal`, `Lightbox`) lack full keyboard focus trapping (Tab key can move focus into background DOM elements).
  - `Header` Mega-Menu and `WhatsNewDrawer` do not move focus into the drawer on open or restore focus to the trigger button on close.
  - `Header` and `Footer` contain a hidden attribution `<span>` (`opacity: 0; pointer-events: none; aria-hidden="true"`) reading `"made by floyd of technology"`.
  - Video elements lack closed captions/VTT tracks (`<track>`).

---

## SECTION 20: Testing and Quality Assurance

- **Automated Test Frameworks:** **None installed or configured.** (`package.json` contains no `test`, `lint`, or `typecheck` scripts; no Jest, Vitest, React Testing Library, Playwright, or Cypress dependencies or test files exist).
- **Checks Executed During This Audit:**
  - `npm run build` (`vite build`) executed cleanly on `2026-12-15`, transforming `2170` modules in `4.02s` with exit code `0`.
- **Requiring Manual Verification:**
  - Cross-browser layout and video autoplay behavior (Chrome, Safari/iOS, Firefox, Edge).
  - Responsive testing across mobile portrait, mobile landscape (`short` query), tablet, and desktop.
  - Manual verification of `mailto:` URI length/handling across desktop and mobile email clients (especially for the 39-field `AdmissionApplicationForm`).
  - Screen-reader and keyboard-only modal navigation audit.

---

## SECTION 21: Dependencies and Licensing

All data verified from `main/package.json` and `main/node_modules/*/package.json`.

| Package | Declared | Installed | Type | License | Purpose & Maintenance Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `react` | `^19.2.8` | `19.3.1` | Production | MIT | Core UI library |
| `react-dom` | `^19.2.8` | `19.3.1` | Production | MIT | React DOM renderer |
| `react-router-dom` | `^7.18.5` | `7.18.5` | Production | MIT | Client-side routing (React Router v7) |
| `gsap` | `^3.15.1` | `3.15.1` | Production | Standard 'no charge' license (`https://gsap.com/standard-license.`) | Animation engine (`ScrollTrigger`, `SplitText`). Verify license terms for commercial/client redistribution if applicable. |
| `lucide-react` | `^1.48.0` | `1.73.0` | Production | ISC | Icon library |
| `canvas-confetti` | `^1.9.4` | `1.9.4` | Production | ISC | Confetti effect used only on `ContactPage.jsx` |
| `vite` | `^8.3.0` | `8.3.8` | Dev | MIT | Build tool & dev server |
| `@vitejs/plugin-react` | `^6.1.1` | `6.3.0` | Dev | MIT | Vite React plugin |
| `tailwindcss` | `^3.4.19` | `3.4.19` | Dev | MIT | Utility CSS framework (v3.x) |
| `postcss` | `^8.5.28` | `8.5.33` | Dev | MIT | CSS processor |
| `autoprefixer` | `^10.6.1` | `10.6.2` | Dev | MIT | CSS vendor prefixing |

---

## SECTION 22: Technical Limitations

1. **No Backend, Database, CMS, or Admin Panel:** All content, news, disclosures, and TC lists are hardcoded in `main/src/data/*.js` and JSX pages; non-technical staff cannot update content without a developer commit and rebuild.
2. **No Server-Side Form Processing:**
   - Contact, Admission & Visit forms depend on `mailto:`, failing silently or poorly on devices without a configured email client, and cannot transmit uploaded photo files automatically.
   - `AdmissionApplicationForm` prompts for Aadhaar numbers without secure HTTPS API storage.
3. **Simulated ERP Portal (`ErpLoginModal.jsx`):** Displays `"Authentication Successful!"` for any input; no real student/parent/staff portal exists.
4. **Incomplete Data / Placeholder Content:**
   - `TC_SESSIONS` in `tcData.js` has 0 records across all 8 sessions (`2017-18` to `2024-25`).
   - `DownloadsPage` curriculum items have no PDFs attached (`"Request a copy"` links to `/contact`).
   - `MandatoryDisclosurePage` Annual Academic Calendar shows `"To be uploaded"`; `RESULTS_CLASS_X` in `disclosureData.js` has `PENDING` (`"To be updated"`) entries and is not rendered.
   - `STUDENT_VOICES` defines 5 student reels with placeholder titles `"Student Story 01"`–`"05"`. Only the first 3 are used, through `STUDENT_TESTIMONIALS`, which does not carry the titles over and whose 3 `quote` strings are all empty, so no student name or quote is shown on the site. Reels 4 and 5 are not used anywhere. `ALUMNI_TOPPERS` is defined but never displayed.
5. **Internal Data Inconsistencies:**
   - Email mismatch: `rkps.gzb@gmail.com` (`rkpsData.js`, `Footer.jsx`) vs `rkpshelpdesk@gmail.com` (shown in the `ContactPage.jsx` contact details; the page's enquiry form sends to `rkps.gzb@gmail.com`).
   - Address variation: `rkpsData.js`, `Footer.jsx`, and `VisitModal.jsx` list two campuses, Main Campus `"NH-9, Lal Kuan"` and City Wing `"Sector-11, Pratap Vihar"`, whereas `ContactPage.jsx` lists a single address, `"Pratap Vihar, Sector 12"` (Sector 12 instead of Sector-11, and no Main Campus).
   - Phone count: `SCHOOL_INFO.phones` has 4 numbers while `Footer.jsx` displays 3.
   - Hours mismatch: `8:00 AM – 3:30 PM` (`ContactPage.jsx`) vs `8:00 AM – 3:00 PM` (`DownloadsPage.jsx`).
   - Alumni/Facilities counts: `15,000+` alumni / `11` facility areas / `5` labs (`rkpsData.js`) vs `10,000+` alumni (`SchoolLegacyPage.jsx`) / `6` facilities (`FacilitiesPage.jsx`) / `4` labs (`disclosureData.js`).
   - Header/Footer show Affiliation `2132212` while `rkpsData.js` and `disclosureData.js` list `2132212 / 2130572`.
6. **Code Hygiene:** Unused components (`Portrait.jsx`, `SnapSlider.jsx`, `VideoModal.jsx`), unused data export (`ALUMNI_TOPPERS`, `RESULTS_CLASS_X`), and ~20+ MB of unreferenced media/documents in `src/assets/` and `public/`.

---

## SECTION 23: Future Improvements

*(Recommendations — not currently implemented)*

1. **Integrate a Real Form Backend / Serverless API:** Connect Enquiry, Visit, and Admission forms to a verified backend or form service (or school ERP API), and remove Aadhaar collection unless transmitted over a secure, compliant backend.
2. **Resolve Placeholder & Simulated Features:** Either link `PORTALS` to the school's real third-party ERP URL or remove `ErpLoginModal`; populate or hide `/transfer-certificates`; attach real curriculum/calendar PDFs to `DownloadsPage` and `MandatoryDisclosurePage`.
3. **Unify Single Source of Truth:** Import `SCHOOL_INFO` everywhere (`ContactPage`, `DownloadsPage`, `Footer`) so email, addresses, hours, and affiliation numbers cannot drift.
4. **Media & Bundle Optimization:** Remove unreferenced `.png`/`.xlsx`/`.pdf` files; compress or stream the `50.12 MB` and `16.33 MB` MP4 videos; configure Vite `manualChunks` (`gsap`, `react-vendor`) to reduce the `523 kB` main bundle below `500 kB`.
5. **SEO & Metadata:** Add `<meta name="description">`, Open Graph tags, canonical URLs, `robots.txt`, `sitemap.xml`, `School` JSON-LD schema, and per-route document titles.
6. **Accessibility & Testing:** Add focus trapping and focus restoration to modals/drawers, add ESLint + Vitest + Playwright smoke tests, and add a dedicated `404` route page.

---

## SECTION 24: Developer Handover Guide

- **Where to work:** All frontend code lives in `main/`. Run `npm install`, `npm run dev` (port `5175`), and `npm run build` inside `main/`.
- **Where content lives:** Edit `main/src/data/rkpsData.js` (school info, hero, tabs, stages, toppers, stories, videos, Floyd), `navigationData.js` (menus, search), `disclosureData.js` (CBSE Appendix IX), and `tcData.js` (TC records).
- **Routing & Actions:** All routes are declared in `main/src/App.jsx`. Global menu/search/drawer items dispatch through `handleNavigateAction`.
- **Styling:** Tailwind classes in `main/tailwind.config.js` (`sas.*` colors, `font-bebas`, `font-sans`, `short` screen) + custom CSS keyframes and reveal classes in `main/src/index.css`.
- **Assets:** Put bundled assets in `main/src/assets/` (imported via `@assets/...`) and raw static files/PDFs/videos in `main/public/` (referenced via `/...`).
- **Deployment:** Push to `main` on GitHub (`floydschoolhq/rkps`). Ensure Vercel Root Directory is `main` so `main/vercel.json` applies SPA rewrites.
- **Known Gotchas:** Look out for `package-lock.json` uncommitted modifications in `main/` if present; remember `ErpLoginModal` is a simulated UI and the forms rely on `mailto:`.

---

## SECTION 25: Final Technical Audit Summary

| Audit Area | Verified Summary |
| :--- | :--- |
| **Project Overview** | Frontend-only React SPA for Radha Krishna Public School, Ghaziabad (CBSE Nursery–Class X). |
| **Tech Stack** | React `19.3.1`, React Router `7.18.5`, Vite `8.3.8`, Tailwind CSS `3.4.19`, GSAP `3.15.1`, Lucide React `1.73.0`, `canvas-confetti` `1.9.4`. |
| **Architecture** | `BrowserRouter` + `AppShell` layout with `handleNavigateAction` dispatcher, `React.lazy` subpages, local state only, static `src/data/*.js` store. |
| **Pages / Routes** | 12 implemented routes (`/` + 11 subpages) + `*` fallback to Home. |
| **Major Components** | `Header`, `Footer`, `WhatsNewDrawer`, `PageHero`, `Hero`, `CorePillars`, `WhyChooseRkps`, `LearningStages`, `FloydSchool`, `PreparedForFuture`, `LifeAtRkps`, `StudentTestimonials`, `MemoriesParallaxGallery`, `AccordionGallery`, `AdmissionApplicationForm`, `ComeAndSeeCta`, and 3 global modals. |
| **External Integrations** | Google Fonts CDN, Google Maps `<iframe>`, WhatsApp (`wa.me`), `mailto:`, `tel:`, outbound social & Floyd links. Zero backend APIs or analytics. |
| **Responsive Implementation** | Responsive Tailwind breakpoints + custom `short` landscape-phone query + mobile `16px` input rule + `TabStrip` / `AccordionGallery` mobile adaptations. |
| **SEO** | Basic `<title>` and viewport meta only; missing meta description, OG tags, canonical URLs, `robots.txt`, `sitemap.xml`, and JSON-LD. |
| **Performance** | `npm run build` succeeds in `4.02s` (`dist/` = `160.17 MB`). Entry JS is `523.09 kB` (`170.22 kB` gzip, >500 kB warning); `public/` holds large unoptimized MP4s (`50.12 MB` max). |
| **Accessibility** | Good ARIA, semantic tags, keyboard escape/arrow handling, and `prefers-reduced-motion` support; lacks modal focus trapping and video captions. |
| **Security** | Zero exposed secrets; safe `noopener,noreferrer` external links; however `ErpLoginModal` is fake, all forms rely on `mailto:`, and Aadhaar is collected via `mailto:`. |
| **Testing** | Zero automated test suites or linters configured; production build verified (`exit code 0`). |
| **Handover Readiness** | Visually polished, build-ready static marketing site; requires backend/form wiring, data reconciliation, missing PDF/TC population, and asset cleanup before full institutional production sign-off. |
