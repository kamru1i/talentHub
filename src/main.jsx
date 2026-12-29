import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "./index.css";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./components/Home";
import ViewDetails from "./components/ViewDetails";
import AppliedJobs from "./components/AppliedJobs";
import AssignmentStatistics from "./components/AssignmentStatistics";
import Error from "./components/Error";
import Blog from "./components/Blog";

const fetchJson = async (url) => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Response(`Failed to load ${url}`, {
      status: response.status,
      statusText: response.statusText,
    });
  }
  return response.json();
};

const HydrateFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-white">
    <div className="flex flex-col items-center gap-3 text-purple-600">
      <span className="loading loading-spinner loading-lg" aria-hidden="true" />
      <p className="text-sm font-semibold text-gray-600">Loading TalentHub...</p>
    </div>
  </div>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <Error />,
    hydrateFallbackElement: <HydrateFallback />,
    children: [
      {
        index: true,
        element: <Home />,
        loader: () => fetchJson("/jobData.json"),
      },
      {
        path: "viewDetails/:id",
        element: <ViewDetails />,
        loader: () => fetchJson("/jobData.json"),
      },
      {
        path: "appliedJobs",
        element: <AppliedJobs />,
        loader: () => fetchJson("/jobData.json"),
      },
      {
        path: "statistics",
        element: <AssignmentStatistics />,
        loader: () => fetchJson("/assignmentData.json"),
      },
      {
        path: "blog",
        element: <Blog />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
