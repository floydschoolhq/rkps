# Project Overview — Radha Krishna Public School (RKPS) Website

**Document Version:** 1.0.0  
**Generation Date:** 2026-12-15  
**Source Documentation:** Companion to [TECHNICAL_DOCUMENTATION.md](./TECHNICAL_DOCUMENTATION.md)

---

## 1. Executive Summary

| Field | Verified Details |
| :--- | :--- |
| **Project Name** | Radha Krishna Public School (RKPS) Website (`rkps-main`, v1.0.0) |
| **Website Category** | K–10 Educational Institution / School Informational & Admissions Website |
| **Institution** | Radha Krishna Public School, Ghaziabad, Uttar Pradesh (Est. 2004; CBSE Affiliated) |
| **Classes Offered** | Nursery, LKG, UKG, and Classes I to X |
| **Implementation Scope** | **Frontend-Only Single-Page Application (SPA)** — no backend, database, CMS, or authentication API exists in the repository. |
| **Repository** | `https://github.com/floydschoolhq/rkps.git` (Branch: `main`, app root inside `main/`) |
| **Project Status** | Compiles cleanly via Vite (`npm run build`). Core UI and 12 routes are implemented; some data/workflows remain static, `mailto:`-based, or pending official records. |

---

## 2. Purpose & Objectives

The website serves as the digital front door for Radha Krishna Public School in Ghaziabad, designed for:
- **Prospective Parents & Guardians:** Exploring academics (Nursery–Class X), campus facilities, fee structure (`/fee-structure.pdf`), age criteria, and submitting admission/campus-visit enquiries.
- **Current Families & Students:** Accessing school announcements ("What's New?"), photo/video galleries, academic syllabi info, and Transfer Certificate lookups.
- **Regulatory & CBSE Compliance:** Publishing CBSE Mandatory Public Disclosure (Appendix IX) records and official certificates (`/mandatory-disclosure`).

---

## 3. Frontend-Only Implementation Scope

All application data is stored statically in `main/src/data/`:
- [rkpsData.js](file:///c:/Users/shans/OneDrive/Desktop/rkps/rkps/main/src/data/rkpsData.js) — school metadata, hero slides, pillars, 5-tab showcase, learning stages, toppers, parent/student videos, 32 campus stories, and Floyd School partner steps.
- [navigationData.js](file:///c:/Users/shans/OneDrive/Desktop/rkps/rkps/main/src/data/navigationData.js) — mega-menu categories, portal links, popular searches, and client-side search index.
- [disclosureData.js](file:///c:/Users/shans/OneDrive/Desktop/rkps/rkps/main/src/data/disclosureData.js) — CBSE Appendix IX tables and `/imp docs/` links.
- [tcData.js](file:///c:/Users/shans/OneDrive/Desktop/rkps/rkps/main/src/data/tcData.js) — Transfer Certificate session buckets (currently empty).

---

## 4. Key Implemented Features

1. **12 Client-Side Routes:** Home, Vision & Mission, School Legacy, Principal's Desk, Director's Desk, Facilities, Admissions, Downloads, Transfer Certificates, Mandatory Disclosure, Gallery, and Contact.
2. **Global Navigation Shell:** Smart sticky header (solidifies on scroll, hides on scroll-down, reveals on scroll-up), 2-column split Mega-Menu (desktop) / accordion (mobile), live client-side Search Overlay, left-docked "What's New?" announcement drawer, and fixed left-edge "Apply Now" tab.
3. **Interactive Multimedia Home Page:** Full-viewport video/image hero slider with sound fallback, GSAP `ScrollTrigger` & `SplitText` reveals, 5-tab "Reasons to Soar" overlapping showcase, 4-stage academic switcher, Floyd School expanding step cards, portrait 9:16 video reel carousels, and a 4-column parallax memory wall.
4. **Enquiry & Compliance Workflows:**
   - **Externally Dependent (`mailto:`):** 7-part online admission application (`AdmissionApplicationForm.jsx`), `AdmissionModal`, `VisitModal`, and `ComeAndSeeCta` quick enquiry generate pre-filled `mailto:rkps.gzb@gmail.com` links.
   - **UI-Only Simulations:** `ContactPage` form displays confetti and success state locally without network submission; `ErpLoginModal` simulates login locally for any credentials.
   - **Static Documents:** Direct preview/download for `/fee-structure.pdf` and 8 official compliance scans under `/imp docs/`.

---

## 5. Development & Production Environment

- **Runtime & Package Manager:** Verified with Node.js `v24.13.0` and npm `11.6.2`.
- **Core Stack:** React `19.3.1`, React Router `7.18.5`, Vite `8.3.8`, Tailwind CSS `3.4.19`, GSAP `3.15.1`, Lucide React `1.73.0`, `canvas-confetti` `1.9.4`.
- **Deployment Target:** Configured for Vercel via `main/vercel.json` (SPA rewrite to `/index.html`). No custom production URL is hardcoded in the repository.
