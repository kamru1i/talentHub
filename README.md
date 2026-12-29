<div align="center">

# TalentHub

**A modern career portal and application-tracking workspace built with React 19, TypeScript 6, Tailwind CSS 4, and Recharts 3.**

Search curated roles with transparent salary ranges, inspect real-time market analytics, publish new listings, and track every application from bookmark to offer — backed by automated tests and CI/CD.

<br />

[![CI](https://github.com/kamru1i/talentHub/actions/workflows/ci.yml/badge.svg?branch=main&style=flat-square)](https://github.com/kamru1i/talentHub/actions/workflows/ci.yml)
![React 19.3.1](https://img.shields.io/badge/React-19.3.1-61DAFB?style=flat-square&logo=react&logoColor=111827)
![TypeScript 6.0.3](https://img.shields.io/badge/TypeScript-6.0.3-3178C6?style=flat-square&logo=typescript&logoColor=white)
![React Router 7.18.8](https://img.shields.io/badge/React_Router-7.18.8-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![Vite 8.4.6](https://img.shields.io/badge/Vite-8.4.6-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS 4.3.5](https://img.shields.io/badge/Tailwind_CSS-4.3.5-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![DaisyUI 5.8.3](https://img.shields.io/badge/DaisyUI-5.8.3-5A0EF8?style=flat-square&logo=daisyui&logoColor=white)
![Recharts 3.11.3](https://img.shields.io/badge/Recharts-3.11.3-8B5CF6?style=flat-square)
![Vitest 5.1.2](https://img.shields.io/badge/Vitest_5.1.2-31_passing-10B981?style=flat-square&logo=vitest&logoColor=white)
![Netlify](https://img.shields.io/badge/Hosted_on-Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=111827)
![npm audit](https://img.shields.io/badge/npm_audit-0_vulnerabilities-059669?style=flat-square)

<br />

**[Live App](https://talenthub-careers.netlify.app/)** · **[Market Analytics](https://talenthub-careers.netlify.app/analytics)** · **[CI Workflow](https://github.com/kamru1i/talentHub/actions/workflows/ci.yml)**

</div>

<br />

![TalentHub Desktop Preview](./docs/preview.png)

> **30-Second Quick Tour** — No account or signup required (everything runs cleanly in your browser workspace):
>
> 1. On [**Home**](https://talenthub-careers.netlify.app/), click any **Browse by Category** card to filter roles live.
> 2. Type a skill (e.g., `TypeScript`, `Figma`, `SQL`), combine **Work Mode** chips (`Remote`, `Hybrid`, `Onsite`), **Job Type**, and **Sort: Salary High to Low**.
> 3. Open [**Job Details**](https://talenthub-careers.netlify.app/viewDetails/1), click **Apply Now**, fill the validated modal, and submit (portfolio URL, resume metadata, and cover note are optional).
> 4. Visit [**Applied Jobs**](https://talenthub-careers.netlify.app/appliedJobs) to update hiring stages (`Applied` → `Interviewing` → `Offer` / `Rejected`), check the **Saved** tab, or click **Export JSON / Import JSON**.
> 5. Click **Post a Job** in the header to publish a custom role and see it appear immediately across search, details, and [**Analytics**](https://talenthub-careers.netlify.app/analytics).
> 6. Toggle **Light / Dark Mode** in the top bar — theme preference persists without a flash of incorrect colors.

---

## Table of Contents

- [Project Overview & System Architecture](#project-overview--system-architecture)
- [Key Features](#key-features)
- [Application Routes](#application-routes)
- [Performance & Security Highlights](#performance--security-highlights)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Local Development Setup](#local-development-setup)
- [CI/CD & Deployment](#cicd--deployment)
- [Author](#author)

---

## Project Overview & System Architecture

**TalentHub** is a standalone single-page career discovery and application-tracking application (`ATS-lite`). It demonstrates end-to-end modern frontend engineering: strict TypeScript domain modeling, accessible interactive UI flows, isolated client-side persistence with schema validation and legacy migration, pure testable filtering/analytics logic, route-level code splitting, automated unit and integration testing, and continuous deployment.

```mermaid
flowchart LR
  Seed["public/jobData.json\n(14 curated roles)"] --> Loader["React Router 7 Loaders\n(fetchJson + HTTP guard)"]
  Storage["Browser localStorage\n(src/services/storage.ts)"] --> JobsCtx["JobsContext\n(useJobs hook)"]
  Theme["OS / localStorage\n(Theme Preference)"] --> ThemeCtx["ThemeContext\n(useTheme hook)"]

  Loader --> Views["Route Views\n(Home, ViewDetails, AppliedJobs, Blog)"]
  JobsCtx --> Views
  ThemeCtx --> Views

  Loader --> Engine["Pure Domain Engine\n(src/services/jobsFilter.ts)"]
  JobsCtx --> Engine
  Engine --> Views
  Engine --> Analytics["AnalyticsDashboard\n(Lazy Recharts 3 Chunk)"]

  Repo["GitHub (main)"] --> CI["GitHub Actions CI\n(typecheck, lint, format, test, build)"]
  Repo --> Netlify["Netlify Production CD\n(netlify.toml + SPA redirects)"]
```

- **Note on Backend / Data Layer:** TalentHub intentionally ships as a zero-setup client SPA backed by `public/jobData.json` and safe `localStorage` persistence (`src/services/storage.ts`), with JSON export/import backups. Because all storage access is isolated behind a single service module, replacing it with a REST/GraphQL backend and auth provider requires minimal UI refactoring.

---

## Key Features

| Area                                 | Capabilities                                                                                                                                                                                                                                | Engineering Highlights                                                                                                                                                                             |
| :----------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Job Discovery & Filtering**        | Search by title, company, location, category, or skill; filter via category cards, work-mode chips (`Remote`, `Hybrid`, `Onsite`), and job-type select (`Full Time`, `Part Time`, `Contract`); sort by featured, salary asc/desc, or newest | Pure `filterAndSortJobs()` & `getCategoryCounts()` engine (`src/services/jobsFilter.ts`) memoized with `useMemo` and backed by unit tests                                                          |
| **Official Brand Identity**          | Crisp vector logos for all 14 seed companies (`Google`, `Stripe`, `Vercel`, `Netflix`, `Shopify`, `Figma`, `Canva`, `Airbnb`, `HubSpot`, `Hoichoi`, `Notion`, `Amazon Prime`, `Wise`, `PayPal`)                                             | Self-contained inline SVGs (`src/components/companyLogos.tsx`) with uniform rounded tiles, theme-aware contrast, zero external image CDN fetches, and monogram fallback for custom companies       |
| **Job Details & Apply Modal**        | Full description, responsibilities, required skills, education, experience, benefits, team size, posted date, contact card, and validated **Apply Now** modal (name, email, portfolio URL, resume file metadata, cover note)                | Handles missing/invalid IDs gracefully with a **Job Not Found** state; prevents duplicate submissions; accessible dialog with Escape/backdrop dismissal                                            |
| **Application Pipeline & Bookmarks** | Live **Applied** and **Saved** tabs; stage updates (`Applied`, `Interviewing`, `Offer`, `Rejected`); stage pill and work-mode dropdown filters; withdraw & unsave controls; live applied badge count in header                              | Outside-click & Escape handling on dropdowns; persisted cleanly via `JobsContext` with instant toast notifications (`react-hot-toast`)                                                             |
| **Employer "Post a Job"**            | Publish new roles live with title, company, category, work mode, job type, location, min/max salary (`$K`), experience level, comma-separated skills, description, and contact email                                                        | Form validation (`salaryMax >= salaryMin`, required fields, email pattern); merges seamlessly across Home, Details, and Analytics; supports deleting custom posted jobs                            |
| **Market Analytics (`/analytics`)**  | 4 KPI cards (`Open Roles`, `Avg. Salary Range`, `Remote & Hybrid %`, `Applied / Saved`) + salary `BarChart`, work-mode donut `PieChart`, supply-vs-applications `RadarChart`, and pipeline progress bars                                    | Route-level `React.lazy()` code splitting keeps Recharts out of the initial bundle; dark/light theme-aware axes, grids, and tooltips                                                               |
| **Theme & Accessibility**            | Light / Dark theme toggle respecting `prefers-color-scheme` and persisting across sessions                                                                                                                                                  | Inline bootstrap script in `index.html` prevents FOUC; semantic landmarks, ARIA attributes (`aria-pressed`, `aria-expanded`, `role="tablist"`, `role="dialog"`), and native `<details>` accordions |
| **Portable Backups & Migration**     | Export and import complete workspace state (`applications`, `savedJobIds`, `customJobs`) as JSON                                                                                                                                            | Runtime schema guards inside `src/services/storage.ts`, safe `try/catch` recovery on corrupted storage, and automatic migration from legacy `applied-job` entries                                  |

---

## Application Routes

| Route                          | Layout                               | Access | Description                                                                                                                                      |
| :----------------------------- | :----------------------------------- | :----- | :----------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                            | `App` (`Header` + `main` + `Footer`) | Public | Hero overview with live metrics, interactive 4-category grid, search/filter/sort toolbar, and expandable 14-role listing grid                    |
| `/viewDetails/:id`             | `App`                                | Public | Detailed job breakdown (description, responsibilities, skills, requirements, benefits, sidebar summary), bookmark toggle, and Apply modal        |
| `/appliedJobs`                 | `App`                                | Public | Application tracker with **Applied** / **Saved** tabs, inline stage selector, work-mode & stage filters, withdraw/unsave, and JSON export/import |
| `/analytics`                   | `App` (`Suspense` lazy chunk)        | Public | Career & Job Market Analytics dashboard with 4 KPI cards, 3 Recharts visualizations, and pipeline stage progress bars                            |
| `/statistics`                  | Redirect (`Navigate`)                | Public | Replaces legacy route cleanly with a client-side redirect to `/analytics`                                                                        |
| `/blog`                        | `App`                                | Public | Engineering Q&A accordion covering Context API, custom hooks, `useRef`, `useMemo`, and portfolio readiness                                       |
| `*` (unmatched / loader error) | `ErrorPage`                          | Public | Dark-mode-aware 404 and route error boundary powered by `useRouteError()` and `isRouteErrorResponse()`                                           |

---

## Performance & Security Highlights

- **Verified Production Build (`tsc --noEmit && vite build`):** Completed in **`1.66s`** with zero TypeScript errors, zero ESLint errors/warnings, and zero chunk-size warnings.
- **Route-Level Code Splitting (verified `dist/` output):**
  - `dist/assets/index-*.js` (initial app bundle): **`441.17 kB`** (`133.26 kB` gzip)
  - `dist/assets/AnalyticsDashboard-*.js` (lazy-loaded Recharts chunk): **`492.11 kB`** (`135.13 kB` gzip)
  - `dist/assets/index-*.css` (Tailwind CSS 4 + DaisyUI 5): **`173.36 kB`** (`60.53 kB` gzip)
  - Self-hosted Manrope font weights (`400`–`800` WOFF2) via `@fontsource/manrope`.
- **Dependency Security (`npm audit`):** **`found 0 vulnerabilities`** across all production and development dependencies.
- **HTTP Security Headers (`netlify.toml`):** Sets `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Referrer-Policy: strict-origin-when-cross-origin` on all routes.
- **Client-Side Validation & Storage Safety:**
  - `ApplyModal` validates required name and email regex (`/^[^\s@]+@[^\s@]+\.[^\s@]+$/`) before submission and blocks duplicate applications.
  - `PostJobModal` validates required fields, positive numeric salary bounds, `salaryMax >= salaryMin`, and valid contact email.
  - `src/services/storage.ts` validates parsed objects, applications, jobs, and stage values at runtime before trusting `localStorage` or imported JSON snapshots.
- **Zero External Logo Latency:** All 14 company logos render as compact inline SVGs (~6.5 kB gzip total) instead of relying on third-party image hosts.

---

## Tech Stack

- **Core & Routing:** React `19.3.1`, React DOM `19.3.1`, TypeScript `6.0.3` (`strict: true`), React Router DOM `7.18.8`
- **Styling, Icons & Typography:** Tailwind CSS `4.3.5` (`@tailwindcss/vite`), DaisyUI `5.8.3`, Heroicons `2.2.0`, `@fontsource/manrope` `6.0.0`, custom inline SVGs
- **Data Visualization & Notifications:** Recharts `3.11.3`, React Hot Toast `2.6.1`
- **Testing & Code Quality:** Vitest `5.1.2`, Testing Library (`@testing-library/react` `16.3.3`, `@testing-library/jest-dom` `8.0.0`, `@testing-library/user-event` `14.6.15`, `@testing-library/dom` `10.4.2`), jsdom `31.3.0`, ESLint `10.17.0` (`@eslint/js` `10.0.1`, `typescript-eslint` `8.79.0`, `eslint-plugin-react-hooks` `7.1.1`, `eslint-plugin-react-refresh` `0.5.8`), Prettier `3.10.3`
- **Build, Hosting & CI/CD:** Vite `8.4.6` (`@vitejs/plugin-react` `6.4.0`), GitHub Actions CI, Netlify (Git CD + `netlify.toml`)

---

## Project Structure

```text
├── .github/
│   └── workflows/
│       └── ci.yml                       # GitHub Actions CI (typecheck, lint, format, test, build)
├── docs/
│   └── preview.png                      # 1280×900 desktop preview screenshot
├── public/
│   ├── _redirects                       # Netlify SPA fallback rewrite rule
│   ├── favicon.svg                      # Brand vector favicon
│   ├── Header-image.png                 # Hero banner portrait
│   ├── jobData.json                     # 14 curated job listings across 4 categories
│   └── og-image.png                     # 1200×630 Open Graph social preview card
├── src/
│   ├── components/
│   │   ├── __tests__/
│   │   │   ├── AppFlows.test.tsx        # Integration tests for search, apply, save, post, theme, 404
│   │   │   └── CompanyBadge.test.tsx    # 15 unit tests for inline SVG logos & monogram fallback
│   │   ├── AnalyticsDashboard.tsx       # Lazy-loaded Recharts KPI & chart dashboard
│   │   ├── AppliedJobs.tsx              # Applied/Saved tabs, filters & JSON backup controls
│   │   ├── AppliedJobsCard.tsx          # Pipeline card with inline hiring-stage selector
│   │   ├── ApplyModal.tsx               # Validated job application dialog
│   │   ├── Banner.tsx                   # Hero section with live stats strip
│   │   ├── Blog.tsx                     # Accessible Engineering Q&A accordion
│   │   ├── CompanyBadge.tsx             # Uniform rounded logo tile + custom monogram fallback
│   │   ├── companyLogos.tsx             # 14 self-contained inline SVG company marks
│   │   ├── Error.tsx                    # 404 & route error boundary component
│   │   ├── FeaturedJobCard.tsx          # Job card with bookmark, status pills & skill chips
│   │   ├── FeaturedJobs.tsx             # Search, work-mode chips, type filter, sort & grid
│   │   ├── Footer.tsx                   # Responsive footer with internal & social links
│   │   ├── Header.tsx                   # Sticky navbar, theme toggle, badge count & mobile menu
│   │   ├── Home.tsx                     # Landing page connecting categories & featured jobs
│   │   ├── JobCategory.tsx              # Interactive 4-category filter grid
│   │   ├── JobCategoryCard.tsx          # Category button card with role count & avg salary
│   │   ├── PostJobModal.tsx             # Employer job-publishing dialog
│   │   ├── ViewDetails.tsx              # Job detail route & Apply modal trigger
│   │   ├── ViewSingleDetail.tsx         # Role description, skills, requirements & benefits
│   │   └── ViewSingleDetailsCard.tsx    # Sticky role summary & contact sidebar
│   ├── context/
│   │   ├── JobsContext.tsx              # Merged jobs, applications, bookmarks & modals provider
│   │   ├── JobsContextValue.ts          # JobsContext type definition & createContext
│   │   ├── ThemeContext.tsx             # Light/Dark mode provider with localStorage sync
│   │   └── ThemeContextValue.ts         # ThemeContext type definition & createContext
│   ├── hooks/
│   │   ├── useJobs.ts                   # Custom hook consuming JobsContext
│   │   └── useTheme.ts                  # Custom hook consuming ThemeContext
│   ├── services/
│   │   ├── __tests__/
│   │   │   ├── jobsFilter.test.ts       # Unit tests for filtering, sorting & analytics
│   │   │   └── storage.test.ts          # Unit tests for storage CRUD, migration & backups
│   │   ├── jobsFilter.ts                # Pure search, filter, sort & analytics calculations
│   │   └── storage.ts                   # Safe localStorage persistence, schema guards & migration
│   ├── test/
│   │   └── setup.ts                     # Vitest jsdom setup & browser API polyfills
│   ├── types/
│   │   └── job.ts                       # Shared TypeScript interfaces & union types
│   ├── App.tsx                          # Root shell, providers, Suspense, Toaster & ScrollRestoration
│   ├── index.css                        # Tailwind CSS 4, custom dark variant & DaisyUI 5 config
│   ├── main.tsx                         # Router configuration, font imports & lazy analytics route
│   └── vite-env.d.ts                    # Vite client module type declarations
├── .gitignore
├── .prettierignore
├── .prettierrc                          # Prettier formatting configuration
├── eslint.config.js                     # ESLint 10 flat configuration
├── index.html                           # SEO, Open Graph & flash-free theme bootstrap script
├── netlify.toml                         # Netlify build, NODE_VERSION, redirects & security headers
├── package.json
├── package-lock.json
├── README.md
├── tsconfig.json                        # Strict TypeScript compiler configuration
└── vite.config.ts                       # Vite 8 & Vitest 5 configuration
```

---

## Local Development Setup

### Prerequisites

- **Node.js** `20.19+` or `22+` (CI and Netlify build with **Node.js `22`**)
- **npm** `10+`

### Installation & Run

```bash
# 1. Clone the repository
git clone https://github.com/kamru1i/talentHub.git
cd talentHub

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
```

Visit `http://localhost:5173` in your browser.

### Build & Verification Commands

```bash
npm run typecheck      # Strict TypeScript check (tsc --noEmit)
npm run lint           # ESLint 10 check across all .ts/.tsx files
npm run format:check   # Verify Prettier formatting
npm test               # Run all 4 Vitest suites (31 tests)
npm run build          # Typecheck + production build into dist/
npm run preview        # Preview the production dist/ bundle locally
```

Additional helper scripts in `package.json`: `npm run format` (auto-format with Prettier) and `npm run test:watch` (interactive Vitest watch mode).

### Environment Variables

No runtime `.env` variables, API keys, or secrets are required to run TalentHub locally (there is no `.env.example` file in this repository). Only the build runtime version is declared in `netlify.toml`:

| Variable       | Description                                                                                                | Example / Default |
| :------------- | :--------------------------------------------------------------------------------------------------------- | :---------------- |
| `NODE_VERSION` | Node.js runtime version used by Netlify during production builds (`[build.environment]` in `netlify.toml`) | `22`              |

---

## CI/CD & Deployment

- **GitHub Actions CI ([`.github/workflows/ci.yml`](./.github/workflows/ci.yml)):**
  - Triggers automatically on every `push` and `pull_request` targeting `main`.
  - Runs on `ubuntu-latest` with **Node.js `22`** and npm caching.
  - Executes `npm ci` → `npm run typecheck` → `npm run lint` → `npm run format:check` → `npm test` → `npm run build`.
- **Netlify Continuous Deployment ([`netlify.toml`](./netlify.toml)):**
  - Connected directly to `kamru1i/talentHub` (`main` branch).
  - Build command: `npm run build` | Publish directory: `dist` | Runtime: `NODE_VERSION = "22"`.
  - SPA fallback routing configured in both `netlify.toml` (`/* → /index.html 200`) and `public/_redirects`.
  - Global security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`) applied to all responses.
  - Live production URL: **[https://talenthub-careers.netlify.app/](https://talenthub-careers.netlify.app/)**

---

## Author

**Kamrul Islam** — Frontend & Full-Stack Developer

- GitHub: [@kamru1i](https://github.com/kamru1i)
- Portfolio: [kamrulislam.me](https://kamrulislam.me)
- Live App: [talenthub-careers.netlify.app](https://talenthub-careers.netlify.app/)
