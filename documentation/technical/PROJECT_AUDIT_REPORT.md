# Technical Audit Report — RKPS Website

**Document Version:** 1.0.0  
**Generation Date:** 2026-12-15  
**Source Documentation:** Companion to [TECHNICAL_DOCUMENTATION.md](./TECHNICAL_DOCUMENTATION.md)

---

## 1. Executive Audit Summary

The RKPS website (`rkps-main`) is a **frontend-only React + Vite Single-Page Application** with 12 routes, strong visual polish, GSAP scroll choreography, and responsive support. However, an audit of the complete repository (`main/src/`, `main/public/`) identifies critical functional gaps, simulated UI workflows, data contradictions, unused assets/code, and SEO/accessibility items that should be resolved before full institutional sign-off.

---

## 2. Verified Technical Limitations

### 2.1 Absence of Backend, Database, CMS, & Authentication
- **No backend or API exists:** All content resides in `main/src/data/*.js` and JSX files.
- **Simulated ERP Portal (`ErpLoginModal.jsx`):** Accepts any non-empty username and password and displays `"Authentication Successful!"` with a fake `"Redirecting to your secure dashboard..."` message before closing after `1500ms`.
- **UI-Only Contact Form (`ContactPage.jsx`):** Submitting the form fires `canvas-confetti` and displays `"Enquiry Submitted Successfully!"` locally without sending an email, API request, or `mailto:`.
- **`mailto:`-Dependent Forms:** `AdmissionApplicationForm.jsx`, `AdmissionModal.jsx`, `VisitModal.jsx`, and `ComeAndSeeCta.jsx` open `mailto:rkps.gzb@gmail.com`. Visitors without a configured local email client cannot submit directly, and `AdmissionApplicationForm` cannot attach selected photo files automatically (only filenames are placed in the email body).
- **Sensitive PII Handling:** `AdmissionApplicationForm.jsx` collects 12-digit Aadhaar numbers into React state and passes them into an unencrypted `mailto:` URI.

### 2.2 Incomplete & Placeholder Content
| Area | File | Verified Finding |
| :--- | :--- | :--- |
| **Transfer Certificates** | `src/data/tcData.js`, `TransferCertificatesPage.jsx` | All 8 sessions (`2017-18` to `2024-25`) have `records: []` (0 records). |
| **Curriculum Downloads** | `src/pages/DownloadsPage.jsx` | Only `/fee-structure.pdf` is downloadable; all 4 curriculum items link to `/contact` ("Request a copy") with no PDFs attached. |
| **Mandatory Disclosure** | `src/data/disclosureData.js`, `MandatoryDisclosurePage.jsx` | `Annual Academic Calendar` has no `file` (`"To be uploaded"`). `RESULTS_CLASS_X` contains `"To be updated"` (`PENDING`) rows for 2023–2025 and is not rendered on the page. |
| **Toppers Data Unused** | `src/data/rkpsData.js` | `ALUMNI_TOPPERS` (6 CBSE Class X 2025 subject toppers) is exported with imported WebPs but never rendered anywhere. |
| **Student Testimonials** | `src/data/rkpsData.js` | `STUDENT_VOICES` defines 5 student reels with placeholder titles `"Student Story 01"`–`"05"`. Only the first 3 are used, through `STUDENT_TESTIMONIALS`, which does not carry the titles over and whose 3 `quote` strings are all empty, so no student name or quote is shown on the site. Reels 4 and 5 are not used anywhere. |
| **404 Page Missing** | `src/App.jsx` | Catch-all route `*` renders `HomePage` instead of a dedicated 404 Not Found page. |

### 2.3 Data & Copy Contradictions Across Files
1. **Contact Email:** `rkps.gzb@gmail.com` (`rkpsData.js`, `Footer.jsx`, `disclosureData.js`) vs `rkpshelpdesk@gmail.com` (`ContactPage.jsx`).
2. **Campus Address:** `rkpsData.js`, `Footer.jsx`, and `VisitModal.jsx` list two campuses, Main Campus `"NH-9, Lal Kuan"` and City Wing `"Sector-11, Pratap Vihar"`, whereas `ContactPage.jsx` lists a single address, `"Pratap Vihar, Sector 12"` (Sector 12 instead of Sector-11, and no Main Campus).
3. **Office Hours:** `8:00 AM – 3:30 PM` (`ContactPage.jsx`) vs `8:00 AM – 3:00 PM` (`DownloadsPage.jsx`).
4. **Telephone Numbers:** `SCHOOL_INFO.phones` lists 4 numbers; `Footer.jsx` displays 3; `ContactPage.jsx` lists `+91 9310300600`.
5. **Alumni & Facility Counts:** `15,000+` alumni, `11` facility areas, `5` STEM labs (`rkpsData.js`) vs `10,000+` alumni (`SchoolLegacyPage.jsx`), `6` facilities (`FacilitiesPage.jsx`), `4` laboratories (`disclosureData.js`).
6. **CBSE Affiliation Display:** `Header.jsx` and `Footer.jsx` show `2132212`, whereas `rkpsData.js` and `disclosureData.js` show `2132212 / 2130572`.
7. **Google Maps Embed (`ContactPage.jsx`):** Uses placeholder-style coordinates/place ID (`0x390cf19b99999999:0x6a12b6f123456789`).

---

## 3. Code Hygiene, Asset Bloat & Performance Findings

- **Large `public/` & `dist/` Footprint:** `public/` is `152.61 MB` and `dist/` is `160.17 MB`. `public/videos/lv_0_20261013064420.mp4` alone is `50.12 MB`, and `parent-review-2.mp4` is `16.33 MB`.
- **Entry Bundle Size Warning:** `vite build` produces `dist/assets/index-*.js` at `523.09 kB` (`170.22 kB` gzip), triggering Vite's `> 500 kB` chunk warning.
- **Unreferenced Components (`src/components/ui/`):** `Portrait.jsx`, `SnapSlider.jsx`, and `VideoModal.jsx` are not imported anywhere.
- **Unreferenced Heavy Assets:**
  - `src/assets/`: `admissions_students.png` (`1.95 MB`), `director.png` (`1.83 MB`), `principal.png` (`1.93 MB`), `Radha Krishna Public School Exterior.png` (`2.43 MB`), `slides/2.png` (`2.30 MB`), `slides/4.png` (`2.30 MB`), `SCAN_20261009_082427092.pdf` (`539 KB`), and 6 unused `.webp` files in `src/assets/photos/`.
  - `public/`: `SCAN_20261009_082427092.pdf`, `photo/image.png` (`1.88 MB`), `photo/favicon.svg`, `photo/icons.svg`, 2 WhatsApp JPEGs, and 5 unreferenced files in `public/imp docs/` (including `.xlsx`).

---

## 4. SEO, Accessibility, & QA Findings

- **SEO:** `index.html` lacks `<meta name="description">`, Open Graph / Twitter Card metadata, canonical links, `robots.txt`, `sitemap.xml`, per-route `<title>` management, and JSON-LD `School` schema.
- **Accessibility:** Modals (`AdmissionModal`, `VisitModal`, `ErpLoginModal`, `Lightbox`) and drawers (`WhatsNewDrawer`, `Header` Mega-Menu) lack keyboard focus traps and focus restoration on close; videos lack `<track>` captions.
- **Security:** `ContactPage` phone field lacks numeric-only validation; `vercel.json` defines no HTTP security headers; Aadhaar collection over `mailto:` is unsuitable for sensitive PII.
- **Testing:** Zero automated unit, integration, or E2E tests and no ESLint/Prettier config exist. Only `npm run build` has been verified (`exit code 0`).

---

## 5. Prioritized Recommendations

| Priority | Recommendation |
| :--- | :--- |
| **P0 (Critical)** | Replace simulated `ContactPage` submission and `ErpLoginModal` with real endpoints or remove/link to the school's actual ERP; remove Aadhaar collection from `mailto:` forms until a secure backend exists. |
| **P1 (High)** | Reconcile all school metadata (`email`, `address`, `hours`, `affiliation`, `alumni`, `labs`) into `SCHOOL_INFO`; verify and update the Google Maps embed place ID; populate or hide empty TC records and missing curriculum/calendar PDFs. |
| **P2 (Medium)** | Purge ~20+ MB of unreferenced `.png`/`.pdf`/`.xlsx` files; compress/stream the `50.12 MB` and `16.33 MB` MP4s; split GSAP/React vendor chunks in `vite.config.js`; add SEO meta tags, `robots.txt`, `sitemap.xml`, and a `404` page. |
| **P3 (Low)** | Remove unused `Portrait.jsx`, `SnapSlider.jsx`, `VideoModal.jsx` (or integrate them); add modal focus trapping, ESLint, and Playwright/Vitest smoke tests. |
