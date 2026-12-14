# Project Directory Structure — RKPS Website

**Document Version:** 1.0.0  
**Generation Date:** 2026-12-15  
**Source Documentation:** Companion to [TECHNICAL_DOCUMENTATION.md](./TECHNICAL_DOCUMENTATION.md)

---

## 1. Complete Relevant Directory Tree

```text
rkps/                                                # Git repository root
├── README.md                                        # Brief project checklist
├── guide.txt                                        # Internal notes & legacy URLs
├── compare.txt                                      # Competitive audit notes (Dec 6, 2026)
├── documentation/
│   └── technical/                                   # Technical documentation suite
└── main/                                            # Active Vite + React application root
    ├── .gitignore
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── postcss.config.js
    ├── tailwind.config.js
    ├── vercel.json
    ├── vite.config.js
    ├── public/                                      # Static public assets (152.61 MB)
    │   ├── fee-structure.pdf                        # Referenced Fee Structure PDF (75.8 KB)
    │   ├── SCAN_20261009_082427092.pdf              # Unreferenced scan (539 KB)
    │   ├── imp docs/                                # 13 CBSE disclosure files (8 referenced)
    │   ├── photo/                                   # story-01..32.jpeg, logo.jpg, posters, unused files
    │   └── videos/                                  # 9 MP4 files (student stories, parent reviews, principal)
    └── src/
        ├── main.jsx                                 # ReactDOM entry point
        ├── App.jsx                                  # BrowserRouter, AppShell, routes, global modals
        ├── index.css                                # Tailwind layers, CSS vars, animations, reduced motion
        ├── assets/                                  # Vite-processed assets (19.96 MB)
        │   ├── floyd/                               # floyd-logo.png, mentor-lab.webp, project-rover.webp, step-build.webp
        │   ├── photos/                              # 19 pre-optimized campus/leadership WebP images
        │   ├── slides/                              # 1.mp4 (used), 2.png & 4.png (unreferenced)
        │   ├── toppers/                             # 6 Class X 2025 topper WebPs (used by ALUMNI_TOPPERS)
        │   └── admissions_students.png*, director.png*, principal.png*, logo.jpg,
        │       Radha Krishna Public School Exterior.png*, Radha Krishna Public School Exterior.webp,
        │       SCAN_20261009_082427092.pdf*
        ├── components/
        │   ├── modals/
        │   │   ├── AdmissionModal.jsx               # Quick admission application popup (mailto:)
        │   │   ├── ErpLoginModal.jsx                # Simulated Parent/Student/Faculty ERP login
        │   │   └── VisitModal.jsx                   # Campus tour booking popup (mailto:)
        │   ├── ui/
        │   │   ├── PageHero.jsx                     # Shared subpage hero + batch scroll reveal
        │   │   ├── Portrait.jsx*                    # Unused portrait with crest/initials fallback
        │   │   ├── SnapSlider.jsx*                  # Unused CSS scroll-snap carousel
        │   │   ├── TabStrip.jsx                     # Swipeable responsive tab container
        │   │   └── VideoModal.jsx*                  # Unused 9:16 video popup dialog
        │   ├── AccordionGallery.css                 # Styles & mobile media queries for AccordionGallery
        │   ├── AccordionGallery.jsx                 # GSAP 3D flex-grow & tilt gallery
        │   ├── AdmissionApplicationForm.jsx         # 7-part (A-G) mailto admission form
        │   ├── ComeAndSeeCta.jsx                    # Home CTA & Quick Admission Enquiry form
        │   ├── CorePillars.jsx                      # 3-pillar ethos section + crest animation
        │   ├── CountUp.jsx                          # GSAP ScrollTrigger number counter
        │   ├── FloydSchool.jsx                      # Floyd School of Technology section
        │   ├── Footer.jsx                           # Institutional footer
        │   ├── Header.jsx                           # Sticky header, search overlay, split mega-menu
        │   ├── Hero.jsx                             # Full-screen hero video/photo slider
        │   ├── LearningStages.jsx                   # 4-stage tabbed academic section
        │   ├── LifeAtRkps.jsx                       # Student stories + parallax gallery wrapper
        │   ├── MemoriesParallaxGallery.jsx          # 4-column opposing-scroll photo backdrop
        │   ├── PreparedForFuture.jsx                # Parent video reviews section
        │   ├── ScrollToTop.jsx                      # Route/hash scroll restoration & ScrollTrigger refresh
        │   ├── StudentTestimonials.jsx              # 9:16 portrait video reel carousel
        │   ├── WhatsNewDrawer.jsx                   # Left-docked announcements & quick-actions drawer
        │   └── WhyChooseRkps.jsx                    # 5-tab overlapping institutional showcase card
        ├── data/
        │   ├── disclosureData.js                    # CBSE Appendix IX metadata & document paths
        │   ├── navigationData.js                    # Menu categories, portals, search index
        │   ├── rkpsData.js                          # School info, hero, tabs, stages, toppers, stories, videos
        │   └── tcData.js                            # Transfer Certificate session arrays (empty)
        ├── hooks/
        │   ├── useBodyScrollLock.js                 # Reference-counted body scroll lock
        │   ├── useInView.js                         # GSAP ScrollTrigger + SplitText section reveal
        │   └── useOnScreen.js                       # IntersectionObserver viewport state
        ├── lib/
        │   ├── gsap.js                              # GSAP plugin registration & helpers
        │   └── playWithSound.js                     # Autoplay-with-sound + gesture unmute helper
        └── pages/
            ├── AdmissionsPage.jsx
            ├── ContactPage.jsx
            ├── DirectorsDeskPage.jsx
            ├── DownloadsPage.jsx
            ├── FacilitiesPage.jsx
            ├── GalleryPage.jsx
            ├── HomePage.jsx
            ├── MandatoryDisclosurePage.jsx
            ├── PrincipalsDeskPage.jsx
            ├── SchoolLegacyPage.jsx
            ├── TransferCertificatesPage.jsx
            └── VisionMissionPage.jsx
```

*\*Files marked with `*` are present in the repository but not imported or referenced in active application code.*

---

## 2. Responsibility of Key Directories & Configuration Files

| Path | Responsibility |
| :--- | :--- |
| `main/package.json` | Defines `rkps-main`, scripts (`dev`, `build`, `preview`), and npm dependencies. |
| `main/vite.config.js` | Configures `@vitejs/plugin-react`, dev server port `5175`, and `@` / `@assets` path aliases. |
| `main/tailwind.config.js` | Defines `sas.*` brand colors, `bebas`/`sans` fonts, `short` landscape screen query, and custom transition durations/easings. |
| `main/postcss.config.js` | Loads `tailwindcss` and `autoprefixer`. |
| `main/vercel.json` | Configures Vercel Vite preset, `npm run build`, `dist` output, and SPA fallback rewrite. |
| `main/index.html` | HTML entry point, favicon, viewport meta, Google Fonts (`Bebas Neue`, `DM Sans`), and `#root` mount target. |
| `main/src/data/` | Static content store replacing a backend/CMS (`rkpsData.js`, `navigationData.js`, `disclosureData.js`, `tcData.js`). |
| `main/src/hooks/` & `main/src/lib/` | Reusable scroll-reveal, IntersectionObserver, scroll-lock, GSAP setup, and video sound utilities. |
| `main/src/components/` | Global layout (`Header`, `Footer`, `WhatsNewDrawer`, `ScrollToTop`), modals, UI primitives, and HomePage sections. |
| `main/src/pages/` | 12 route-level views (`HomePage` eager; 11 subpages lazy-loaded via `React.lazy`). |
| `main/public/` | Unprocessed static downloads, CBSE disclosure documents, gallery story JPEGs, and MP4 videos served from `/`. |
