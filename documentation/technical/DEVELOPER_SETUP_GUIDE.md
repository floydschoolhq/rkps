# Developer Setup Guide — RKPS Website

**Document Version:** 1.0.0  
**Generation Date:** 2026-12-15  
**Source Documentation:** Companion to [TECHNICAL_DOCUMENTATION.md](./TECHNICAL_DOCUMENTATION.md)

---

## 1. Prerequisites

- **Node.js:** Verified on `v24.13.0` (Node.js 20 LTS or higher recommended for Vite `^8.3.0`).
- **npm:** Verified on `11.6.2`.
- **Git:** To clone and manage the repository.

---

## 2. Local Installation & Development Steps

> [!IMPORTANT]
> The Vite project resides inside the `main/` subdirectory of the git repository, **not** at the repository root.

```powershell
# 1. Clone the repository
git clone https://github.com/floydschoolhq/rkps.git

# 2. Enter the frontend application directory
cd rkps/main

# 3. Install npm dependencies
npm install

# 4. Start the local Vite development server (port 5175)
npm run dev
```

Once running, open `http://localhost:5175` in your browser (`vite.config.js` sets `server.port: 5175` and `open: false`).

---

## 3. Available npm Scripts (`main/package.json`)

| Script | Command | Purpose |
| :--- | :--- | :--- |
| `npm run dev` | `vite` | Starts local development server with HMR on `http://localhost:5175`. |
| `npm run build` | `vite build` | Bundles production assets into `main/dist/`. |
| `npm run preview` | `vite preview` | Serves `main/dist/` locally to verify the production build. |

*(Note: No `test`, `lint`, or `format` scripts exist in `main/package.json`.)*

---

## 4. Environment Variables

No `.env` files or environment variables are required or referenced anywhere in the project.

---

## 5. Content & Code Quick-Edit Map

- **School details, stats, hero slides, learning stages, testimonials, campus stories, Floyd section:** [rkpsData.js](file:///c:/Users/shans/OneDrive/Desktop/rkps/rkps/main/src/data/rkpsData.js)
- **Header mega-menu links, portals, search index:** [navigationData.js](file:///c:/Users/shans/OneDrive/Desktop/rkps/rkps/main/src/data/navigationData.js)
- **CBSE Mandatory Disclosure data & document paths:** [disclosureData.js](file:///c:/Users/shans/OneDrive/Desktop/rkps/rkps/main/src/data/disclosureData.js)
- **Transfer Certificates records:** [tcData.js](file:///c:/Users/shans/OneDrive/Desktop/rkps/rkps/main/src/data/tcData.js)
- **Routes & global modals:** [App.jsx](file:///c:/Users/shans/OneDrive/Desktop/rkps/rkps/main/src/App.jsx)
- **Theme tokens & animations:** [tailwind.config.js](file:///c:/Users/shans/OneDrive/Desktop/rkps/rkps/main/tailwind.config.js) and [index.css](file:///c:/Users/shans/OneDrive/Desktop/rkps/rkps/main/src/index.css)

---

## 6. Common Setup Issues & Solutions

1. **`npm ERR! Could not read package.json` in `rkps/`:** You are in the git root instead of `rkps/main/`. Run `cd main`.
2. **Port `5175` conflict:** Stop the existing process on port `5175` or run `npx vite --port 5176`.
3. **Slow clone or OneDrive file locking on Windows:** `main/public/` contains `152.61 MB` of videos and PDFs. Pause OneDrive syncing if `npm run build` encounters `EBUSY` file locks on `dist/`.
4. **Rollup/Rolldown `> 500 kB` chunk warning during `npm run build`:** Expected behavior in current configuration; `index-*.js` is `523.09 kB` (`170.22 kB` gzip) and build still exits with code `0`.
