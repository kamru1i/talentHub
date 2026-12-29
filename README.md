<div align="center">

# TalentHub

**A modern career portal & application-tracking workspace built with React 19, TypeScript, Tailwind CSS 4, and Recharts 3.**

Discover curated roles with transparent salary ranges, inspect live job-market analytics, publish new listings, and manage every application from bookmark to offer — all backed by automated tests and CI/CD.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-talenthub--careers.netlify.app-7C3AED?style=for-the-badge&logo=netlify&logoColor=white)](https://talenthub-careers.netlify.app/)
[![CI Status](https://img.shields.io/github/actions/workflow/status/kamru1i/talentHub/ci.yml?branch=main&style=for-the-badge&label=CI)](https://github.com/kamru1i/talentHub/actions/workflows/ci.yml)
![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=111827)
![TypeScript 6](https://img.shields.io/badge/TypeScript-6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Vitest](https://img.shields.io/badge/Tests-31%20Passing-10B981?style=for-the-badge&logo=vitest&logoColor=white)
![Security](https://img.shields.io/badge/npm%20audit-0%20vulnerabilities-059669?style=for-the-badge)

<br />

<img src="./public/og-image.png" alt="TalentHub — Modern Career Portal" width="100%" />

</div>

---

## What Is TalentHub?

**TalentHub** is a production-styled, single-page **career discovery portal and application tracking system (ATS-lite)** designed to showcase full-lifecycle frontend engineering — from responsive UI craft and interactive data visualization to strict type safety, client-side persistence, automated testing, and continuous deployment.

Whether you are a **client** evaluating UI/UX polish or a **hiring team** reviewing code quality, every workflow works out of the box with zero backend setup required.

---

## Live Demo & 60-Second Reviewer Walkthrough

| Route                                                                                     | Purpose                                                                                          |
| :---------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------- |
| [**Home (`/`)**](https://talenthub-careers.netlify.app/)                                  | Hero overview with live metrics, interactive category cards, search, filtering, and sorting      |
| [**Analytics (`/analytics`)**](https://talenthub-careers.netlify.app/analytics)           | Real-time salary benchmarks, work-mode share, supply-vs-application radar, and pipeline progress |
| [**Applied & Saved (`/appliedJobs`)**](https://talenthub-careers.netlify.app/appliedJobs) | Application pipeline tracker, hiring-stage updates, saved bookmarks, and JSON backup/restore     |
| [**Job Details (`/viewDetails/1`)**](https://talenthub-careers.netlify.app/viewDetails/1) | Full role breakdown, required skills, benefits, contact card, and validated Apply modal          |
| [**Engineering Q&A (`/blog`)**](https://talenthub-careers.netlify.app/blog)               | Accessible accordion covering React architecture, hooks, performance, and portfolio readiness    |

> **Compatibility:** Legacy `/statistics` links automatically redirect to `/analytics`.

**Try these flows in under a minute:**

1. Click any **Browse by Category** card (`Engineering`, `Creative Design`, `Marketing & Sales`, `Account & Finance`) to filter roles live.
2. Search by skill (e.g., `TypeScript`, `Figma`, `SQL`), combine **Work Mode** chips (`Remote`, `Hybrid`, `Onsite`), **Job Type**, and **Sort: Salary High to Low**.
3. Open a role and click **Apply Now** — submit your details (including optional portfolio URL, resume metadata, and cover note).
4. Visit **Applied Jobs** to advance the hiring stage (`Applied` → `Interviewing` → `Offer` / `Rejected`), switch to the **Saved** tab, or **Export / Import JSON**.
5. Click **Post a Job** in the header to publish a new listing and see it immediately appear in search, detail views, and `/analytics` charts.
6. Toggle **Light / Dark Mode** in the header — themes respect OS preference and persist without a flash of incorrect colors.

---

## Key Features

### For Job Seekers & Candidates

- **Curated 14-Role Dataset with Official SVG Logos:** Realistic listings across 4 categories with inline, theme-aware vector brand marks for Google, Stripe, Vercel, Netflix, Shopify, Figma, Canva, Airbnb, HubSpot, Hoichoi, Notion, Amazon Prime, Wise, and PayPal (zero external image requests).
- **Multi-Faceted Search & Sorting:** Live matching across job title, company, location, category, and skill tags, combined with work-mode chips, job-type filters, and salary/date sorting.
- **Rich Job Detail Pages:** Full description, key responsibilities, skill chips, educational & experience requirements, benefits checklist, team size, posted date, contact info, and graceful **Job Not Found** handling.
- **Validated Application Modal:** Client-side validation for required fields, email format, optional portfolio/LinkedIn URL, resume file metadata preview, and cover note.
- **Application Pipeline & Bookmarks:** Update hiring stages inline, filter applications by stage or work mode, bookmark/unsave roles across pages, withdraw applications, and see a live badge count in the header.
- **Portable Workspace Backups:** One-click **Export JSON / Import JSON** for `applications`, `savedJobIds`, and `customJobs`, plus automatic migration from legacy `applied-job` `localStorage` entries.

### For Employers & Recruiters

- **Post a New Role (`PostJobModal`):** Validated publishing modal supporting title, company, category, work mode, job type, location, min/max salary range (`$K`), experience level, comma-separated skills, description, and contact email.
- **Instant Live Integration:** Custom posted jobs merge seamlessly with seed roles across search, details, bookmarks, applications, and market analytics — with monogram fallback badges for arbitrary company names and one-click deletion.

### Career & Job Market Analytics (`/analytics`)

- **4 Real-Time KPI Cards:** Total open roles, average salary range (`$K` USD), Remote/Hybrid share (`%`), and personal pipeline summary (`Applied / Saved`).
- **Interactive Recharts 3 Visualizations:**
  - **Average Salary Range by Category** (`BarChart` comparing average min vs. max compensation)
  - **Work Mode Distribution** (donut `PieChart` across Remote, Hybrid, and Onsite)
  - **Market Supply vs. Your Applications** (`RadarChart` mapping open roles against submitted applications)
  - **Application Pipeline Stages** (live progress bars across `Applied`, `Interviewing`, `Offer`, and `Rejected`)

### UX, Performance & Accessibility

- **Flash-Free Light / Dark Mode:** Inline bootstrap script sets `data-theme` and `.dark` before first paint using `localStorage` or `prefers-color-scheme`.
- **Route-Level Code Splitting:** `AnalyticsDashboard` and Recharts load lazily as a separate chunk, keeping initial page loads fast.
- **Accessibility First:** Semantic HTML landmarks, ARIA states (`aria-pressed`, `aria-expanded`, `role="dialog"`, `role="tablist"`), Escape/outside-click handling on modals and dropdowns, keyboard-friendly `<details>` accordions, and responsive mobile navigation.
- **Polished Error Handling:** Clean, dark-mode-aware 404 and route error boundary powered by `useRouteError()` and `isRouteErrorResponse()`.

---

## Architecture & Data Flow

```mermaid
flowchart LR
  Seed["public/jobData.json\n(14 curated roles)"] --> Loader["React Router Loaders\n(fetchJson + error guard)"]
  Storage["localStorage\n(src/services/storage.ts)"] --> JobsCtx["JobsContext\n(useJobs hook)"]
  ThemePref["OS / localStorage\n(ThemePreference)"] --> ThemeCtx["ThemeContext\n(useTheme hook)"]

  Loader --> Pages["Route Views\n(Home, ViewDetails, AppliedJobs, Blog)"]
  JobsCtx --> Pages
  ThemeCtx --> Pages

  JobsCtx --> Filter["Pure Domain Engine\n(src/services/jobsFilter.ts)"]
  Loader --> Filter
  Filter --> Pages
  Filter --> Analytics["AnalyticsDashboard\n(Lazy-Loaded Recharts Chunk)"]
```

- **Strict separation of concerns:** UI components never read or parse `localStorage` directly — all persistence, schema validation, legacy migration, and snapshot import/export live inside [`src/services/storage.ts`](./src/services/storage.ts).
- **Pure, testable business logic:** Search, filtering, sorting, category aggregation, and analytics calculations live inside [`src/services/jobsFilter.ts`](./src/services/jobsFilter.ts).
- **Decoupled brand assets:** All 14 inline SVG brand icons live in [`src/components/companyLogos.tsx`](./src/components/companyLogos.tsx) with uniform sizing and automatic monogram fallback via [`src/components/CompanyBadge.tsx`](./src/components/CompanyBadge.tsx).

---

## Tech Stack & Engineering Decisions

| Layer               | Technology                                       | Why It Was Chosen                                                            |
| :------------------ | :----------------------------------------------- | :--------------------------------------------------------------------------- |
| **UI Framework**    | React 19                                         | Modern concurrent rendering with clean component composition                 |
| **Language**        | TypeScript 6 (`strict: true`)                    | End-to-end type safety across domain models, loaders, contexts, and services |
| **Routing**         | React Router DOM 7                               | Data loaders, route error boundaries, scroll restoration, and lazy routes    |
| **Build Tool**      | Vite 8                                           | Near-instant HMR and optimized production chunking                           |
| **Styling**         | Tailwind CSS 4 (`@tailwindcss/vite`) + DaisyUI 5 | Utility-first styling, class-based dark mode, and accessible UI primitives   |
| **Icons & Fonts**   | Heroicons 2, Inline SVGs, `@fontsource/manrope`  | Self-hosted typography and zero external image latency                       |
| **Visualization**   | Recharts 3                                       | Responsive, theme-aware Bar, Pie, and Radar charts                           |
| **Notifications**   | React Hot Toast 2                                | Lightweight, accessible status feedback for user actions                     |
| **Testing**         | Vitest 5 + Testing Library + jsdom               | Fast unit and user-flow integration tests matching real interactions         |
| **Code Quality**    | ESLint 10 (flat config) + Prettier 3             | Enforced formatting, React Hooks rules, and zero-warning builds              |
| **CI/CD & Hosting** | GitHub Actions + Netlify                         | Automated verification on every push/PR and instant production deploys       |

---

## Quality, Performance & Testing Benchmarks

| Metric                                | Result                                                                                     |
| :------------------------------------ | :----------------------------------------------------------------------------------------- |
| **Security Audit (`npm audit`)**      | `0 vulnerabilities`                                                                        |
| **Type Safety (`npm run typecheck`)** | `0 errors` (`strict`, `noUnusedLocals`, `noUnusedParameters`)                              |
| **Linting (`npm run lint`)**          | `0 errors, 0 warnings`                                                                     |
| **Automated Tests (`npm test`)**      | `4 test suites / 31 passing tests` (services, logo registry, full user flows)              |
| **Main App Bundle (gzip)**            | `~133 kB` (`index.js` + `~60.5 kB` CSS + lazy-loaded Recharts chunk)                       |
| **Analytics Chunk (lazy, gzip)**      | `~135 kB` (loaded only when visiting `/analytics`)                                         |
| **CI Pipeline**                       | Runs `typecheck`, `lint`, `format:check`, `test`, and `build` on every push & PR           |
| **Live Production Hosting**           | Auto-deployed via Netlify on `main` using `netlify.toml` (SPA fallback + security headers) |

---

## Local Setup & Scripts

### Prerequisites

- **Node.js** `20.19+` or `22+` (CI and Netlify build with **Node 22**)
- **npm** `10+`

### Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/kamru1i/talentHub.git
cd talentHub

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open `http://localhost:5173` in your browser.

### Available Scripts

| Command                | Description                                            |
| :--------------------- | :----------------------------------------------------- |
| `npm run dev`          | Start the Vite local development server                |
| `npm run typecheck`    | Run strict TypeScript type checking (`tsc --noEmit`)   |
| `npm run lint`         | Run ESLint across all `.ts` and `.tsx` files           |
| `npm run format`       | Format source and docs files with Prettier             |
| `npm run format:check` | Verify Prettier formatting (used in CI)                |
| `npm test`             | Run all Vitest unit and integration tests once         |
| `npm run test:watch`   | Run Vitest in interactive watch mode                   |
| `npm run build`        | Typecheck and build the production bundle into `dist/` |
| `npm run preview`      | Preview the built `dist/` bundle locally               |

---

## Project Structure

```text
├── .github/
│   └── workflows/
│       └── ci.yml                 # GitHub Actions CI (typecheck, lint, format, test, build)
├── public/
│   ├── _redirects                 # Netlify SPA fallback rule
│   ├── favicon.svg                # Brand SVG favicon
│   ├── Header-image.png           # Hero banner portrait
│   ├── jobData.json               # 14 curated job listings across 4 categories
│   └── og-image.png               # 1200x630 Open Graph social preview card
├── src/
│   ├── components/
│   │   ├── __tests__/             # AppFlows & CompanyBadge tests
│   │   ├── AnalyticsDashboard.tsx # Lazy-loaded Recharts analytics dashboard
│   │   ├── AppliedJobs.tsx        # Tracker tabs, filters, and JSON export/import
│   │   ├── AppliedJobsCard.tsx    # Pipeline card with inline stage selector
│   │   ├── ApplyModal.tsx         # Validated job application modal
│   │   ├── Banner.tsx             # Hero section with live stats strip
│   │   ├── Blog.tsx               # Accessible engineering Q&A accordion
│   │   ├── CompanyBadge.tsx       # Uniform logo tile + custom monogram fallback
│   │   ├── companyLogos.tsx       # 14 lightweight inline SVG brand marks
│   │   ├── Error.tsx              # 404 & route error boundary page
│   │   ├── FeaturedJobCard.tsx    # Job card with bookmark, badges & skill chips
│   │   ├── FeaturedJobs.tsx       # Search, filter chips, sort & listing grid
│   │   ├── Footer.tsx             # Responsive footer with social & nav links
│   │   ├── Header.tsx             # Sticky nav, dark-mode toggle & mobile menu
│   │   ├── Home.tsx               # Landing view connecting categories & jobs
│   │   ├── JobCategory.tsx        # Interactive category grid
│   │   ├── JobCategoryCard.tsx    # Category filter card with live count & avg salary
│   │   ├── PostJobModal.tsx       # Employer job-publishing modal
│   │   ├── ViewDetails.tsx        # Role detail route & Apply modal trigger
│   │   ├── ViewSingleDetail.tsx   # Job body sections (skills, benefits, requirements)
│   │   └── ViewSingleDetailsCard.tsx # Sticky summary & contact sidebar
│   ├── context/                   # ThemeContext & JobsContext (+ value modules)
│   ├── hooks/                     # useTheme & useJobs custom hooks
│   ├── services/
│   │   ├── __tests__/             # Unit tests for filtering & storage services
│   │   ├── jobsFilter.ts          # Search, filter, sort & analytics engine
│   │   └── storage.ts             # Safe localStorage, migration & backup helpers
│   ├── test/
│   │   └── setup.ts               # Vitest jsdom setup & browser polyfills
│   ├── types/
│   │   └── job.ts                 # Shared TypeScript domain interfaces
│   ├── App.tsx                    # Root layout shell & providers
│   ├── index.css                  # Tailwind CSS 4 + DaisyUI 5 + dark variant
│   ├── main.tsx                   # Router setup, loaders & lazy routes
│   └── vite-env.d.ts              # Vite client type declarations
├── .prettierignore
├── .prettierrc
├── eslint.config.js
├── index.html                     # SEO, Open Graph & flash-free theme script
├── netlify.toml                   # Build config, SPA redirects & security headers
├── package.json
├── tsconfig.json
└── vite.config.ts                 # Vite + Vitest configuration
```

---

## Backend-Ready Extension Roadmap

Because all persistence logic is isolated behind [`src/services/storage.ts`](./src/services/storage.ts), TalentHub can evolve cleanly into a full-stack SaaS platform with minimal UI refactoring:

- Swap `localStorage` calls for a **Supabase / Firebase / REST API** repository with authentication and cross-device syncing.
- Add **real resume file uploads** (e.g., S3 / Supabase Storage / Netlify Blobs) inside `ApplyModal`.
- Introduce **role-based dashboards** for recruiters to review incoming candidate pipelines.
- Add **Playwright E2E tests** alongside the existing Vitest suite in GitHub Actions.

---

## Deployment

TalentHub is connected directly to Netlify via Git continuous deployment:

- **Production branch:** `main`
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Runtime:** Node.js `22` (configured in [`netlify.toml`](./netlify.toml))
- **Security headers:** `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Referrer-Policy: strict-origin-when-cross-origin`

---

## Author

**Kamrul Islam**

- Portfolio: [kamrulislam.me](https://kamrulislam.me)
- GitHub: [@kamru1i](https://github.com/kamru1i)
- Live App: [talenthub-careers.netlify.app](https://talenthub-careers.netlify.app/)
