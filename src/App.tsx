import { Suspense } from "react";
import { Outlet, ScrollRestoration } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "./context/ThemeContext";
import { JobsProvider } from "./context/JobsContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PostJobModal from "./components/PostJobModal";

const RouteFallback = () => (
  <div className="min-h-[50vh] flex items-center justify-center">
    <div className="flex flex-col items-center gap-3 text-purple-600 dark:text-purple-400">
      <span className="loading loading-spinner loading-md" aria-hidden="true" />
      <p className="text-sm font-medium text-gray-600 dark:text-slate-300">
        Loading view...
      </p>
    </div>
  </div>
);

function App() {
  return (
    <ThemeProvider>
      <JobsProvider>
        <div className="min-h-screen flex flex-col bg-white text-gray-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
          <Header />
          <main className="flex-1">
            <Suspense fallback={<RouteFallback />}>
              <Outlet />
            </Suspense>
          </main>
          <Footer />
          <PostJobModal />
          <Toaster
            position="top-right"
            toastOptions={{
              className:
                "font-medium text-sm dark:bg-slate-800 dark:text-slate-100 dark:border dark:border-slate-700",
            }}
          />
          <ScrollRestoration />
        </div>
      </JobsProvider>
    </ThemeProvider>
  );
}

export default App;
