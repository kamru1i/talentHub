import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "./index.css";
import {
  Navigate,
  RouterProvider,
  createBrowserRouter,
} from "react-router-dom";
import App from "./App";
import Home from "./components/Home";
import ViewDetails from "./components/ViewDetails";
import AppliedJobs from "./components/AppliedJobs";
import ErrorPage from "./components/Error";
import Blog from "./components/Blog";
import type { Job } from "./types/job";

const AnalyticsDashboard = React.lazy(
  () => import("./components/AnalyticsDashboard")
);

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Response(`Failed to load ${url}`, {
      status: response.status,
      statusText: response.statusText,
    });
  }
  return (await response.json()) as T;
}

const HydrateFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950">
    <div className="flex flex-col items-center gap-3 text-purple-600 dark:text-purple-400">
      <span className="loading loading-spinner loading-lg" aria-hidden="true" />
      <p className="text-sm font-semibold text-gray-600 dark:text-slate-300">
        Loading TalentHub...
      </p>
    </div>
  </div>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <HydrateFallback />,
    children: [
      {
        index: true,
        element: <Home />,
        loader: () => fetchJson<Job[]>("/jobData.json"),
      },
      {
        path: "viewDetails/:id",
        element: <ViewDetails />,
        loader: () => fetchJson<Job[]>("/jobData.json"),
      },
      {
        path: "appliedJobs",
        element: <AppliedJobs />,
        loader: () => fetchJson<Job[]>("/jobData.json"),
      },
      {
        path: "analytics",
        element: <AnalyticsDashboard />,
        loader: () => fetchJson<Job[]>("/jobData.json"),
      },
      {
        path: "statistics",
        element: <Navigate to="/analytics" replace />,
      },
      {
        path: "blog",
        element: <Blog />,
      },
    ],
  },
]);

const rootElement = document.getElementById("root");
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <RouterProvider router={router} />
    </React.StrictMode>
  );
}
