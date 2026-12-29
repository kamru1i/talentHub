# TalentHub

TalentHub is a modern single-page job portal built with React and Vite. Users can browse job categories and featured roles, view detailed job descriptions, apply and persist applications in `localStorage`, filter applied roles by work mode (`All`, `Remote`, `Onsite`), withdraw applications, inspect assignment performance on an interactive radar chart, and explore React FAQ articles.

## Live Demo

- [https://talent-hub-assignment-09.netlify.app/](https://talent-hub-assignment-09.netlify.app/)

## Key Features

- **Job Discovery** — Browse job categories and featured opportunities with expandable listings (`See All Jobs` / `See Less`).
- **Job Details & Apply Flow** — Inspect full role descriptions, responsibilities, requirements, compensation, and contact details with instant toast feedback and duplicate-application prevention.
- **Applied Jobs Tracker** — View persisted applications from `localStorage`, filter by `All`, `Remote`, or `Onsite`, and remove applications with empty-state guidance.
- **Assignment Statistics** — Summary metrics (total, average, highest) paired with a responsive Recharts Radar Chart.
- **Blog Q&A** — Accessible accordion covering Context API, custom hooks, `useRef`, and `useMemo`.
- **Responsive Design & Error Handling** — Mobile-friendly navigation bar, clean responsive grids, graceful missing-job handling, and a professional 404 error page.

## Tech Stack

- **UI & Routing:** React 19, React Router DOM 7
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS 4 (`@tailwindcss/vite`), DaisyUI 5, Manrope (`@fontsource/manrope`)
- **Icons & Notifications:** Heroicons 2, React Hot Toast 2
- **Data Visualization:** Recharts 3
- **Hosting:** Netlify (configured via `netlify.toml` + SPA fallback)

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

## Project Structure

```text
├── public/
│   ├── _redirects
│   ├── assignmentData.json
│   ├── categoryList.json
│   ├── favicon.svg
│   ├── Header-image.png
│   └── jobData.json
├── src/
│   ├── components/
│   │   ├── AppliedJobs.jsx
│   │   ├── AppliedJobsCard.jsx
│   │   ├── AssignmentStatistics.jsx
│   │   ├── Banner.jsx
│   │   ├── Blog.jsx
│   │   ├── Error.jsx
│   │   ├── FeaturedJobCard.jsx
│   │   ├── FeaturedJobs.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── Home.jsx
│   │   ├── JobCategory.jsx
│   │   ├── JobCategoryCard.jsx
│   │   ├── ViewDetails.jsx
│   │   ├── ViewSingleDetail.jsx
│   │   └── ViewSingleDetailsCard.jsx
│   ├── utilities/
│   │   └── fakedb.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── netlify.toml
├── package.json
└── vite.config.js
```
