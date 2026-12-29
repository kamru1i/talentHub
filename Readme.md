# TalentHub v2.0 — Modern Career Portal

TalentHub is a production-styled React 19 & TypeScript career portal built with Vite, Tailwind CSS 4, DaisyUI 5, and Recharts 3. It combines interactive job discovery, transparent salary analytics, a full application pipeline tracker, employer job posting, dark mode, automated tests, and GitHub Actions CI/CD.

## Live Demo

- **Production:** [https://talenthub-careers.netlify.app/](https://talenthub-careers.netlify.app/)

## Highlights & Features

- **Interactive Search & Filtering** — Search across job titles, companies, locations, categories, and skills; filter by category card clicks, work mode (`Remote`, `Hybrid`, `Onsite`), and job type (`Full Time`, `Part Time`, `Contract`); sort by featured, salary high-to-low, salary low-to-high, or newest.
- **14 Curated Roles + Employer Post-a-Job** — Rich structured job dataset with transparent salary ranges, tech-stack tags, benefits, and experience levels, plus a modal allowing users to publish new roles live to the board.
- **Application Pipeline & Bookmarks** — Submit applications via a validated modal (name, email, portfolio URL, resume filename metadata, cover note), advance stages (`Applied` → `Interviewing` → `Offer` / `Rejected`), bookmark roles for later, and withdraw anytime.
- **Portable JSON Backup & Migration** — Export/import your entire workspace (`applications`, `savedJobIds`, `customJobs`) as JSON, with automatic migration from legacy `applied-job` storage entries.
- **Career & Job Market Analytics (`/analytics`)** — Lazy-loaded dashboard featuring KPI cards, an average salary range `BarChart`, work mode `PieChart`, market supply vs application `RadarChart`, and pipeline progress bars. (`/statistics` redirects cleanly to `/analytics`.)
- **Dark Mode & Accessibility** — Flash-free Light/Dark theme persistence respecting OS preference, semantic landmarks, accessible modals/accordions, and responsive mobile navigation.
- **Engineering Quality** — Strict TypeScript, ESLint 10 flat config, Prettier formatting, Vitest + React Testing Library unit/integration tests, Open Graph social preview card, and GitHub Actions CI.

## Tech Stack

- **Core:** React 19, TypeScript 6, React Router DOM 7
- **Build & Tooling:** Vite 8, ESLint 10, Prettier 3, GitHub Actions CI
- **Styling & UI:** Tailwind CSS 4 (`@tailwindcss/vite`), DaisyUI 5, Heroicons 2, Manrope (`@fontsource/manrope`), React Hot Toast 2
- **Visualization:** Recharts 3 (code-split lazy chunk)
- **Testing:** Vitest 5, Testing Library (`react`, `jest-dom`, `user-event`), jsdom
- **Hosting:** Netlify (Git continuous deployment + `netlify.toml`)

## Scripts

```bash
npm install          # Install dependencies
npm run dev          # Start Vite dev server
npm run typecheck    # Run strict TypeScript check
npm run lint         # Run ESLint
npm run format       # Format codebase with Prettier
npm run format:check # Verify Prettier formatting
npm test             # Run Vitest unit & integration tests
npm run build        # Typecheck and build production bundle
npm run preview      # Preview production build locally
```

## Project Structure

```text
├── .github/workflows/ci.yml   # GitHub Actions CI pipeline
├── public/
│   ├── _redirects
│   ├── favicon.svg
│   ├── Header-image.png
│   ├── jobData.json           # 14 curated job listings
│   └── og-image.png           # 1200x630 Open Graph preview
├── src/
│   ├── components/            # Pages, modals, cards, charts & tests
│   ├── context/               # Theme & Jobs React Contexts
│   ├── hooks/                 # useTheme & useJobs hooks
│   ├── services/              # storage.ts & jobsFilter.ts + unit tests
│   ├── test/setup.ts          # Vitest jsdom setup & polyfills
│   ├── types/job.ts           # Strict domain interfaces
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── eslint.config.js
├── index.html
├── netlify.toml
├── tsconfig.json
└── vite.config.ts
```

## Deployment

Every push to `main` runs the GitHub Actions CI workflow (`typecheck`, `lint`, `format:check`, `test`, `build`) and automatically deploys via Netlify using `netlify.toml` (`NODE_VERSION = "22"`, SPA redirects, and security headers).
