import {
  Link,
  isRouteErrorResponse,
  useNavigate,
  useRouteError,
} from "react-router-dom";
import { ArrowUturnLeftIcon, HomeIcon } from "@heroicons/react/24/solid";

const ErrorPage = () => {
  const navigate = useNavigate();
  const error = useRouteError();

  const isResponseError = isRouteErrorResponse(error);
  const statusCode = isResponseError ? error.status : 500;
  const isNotFound = statusCode === 404;

  const title = isNotFound ? "Page Not Found" : "Something Went Wrong";
  const description = isNotFound
    ? "The page you are looking for might have been moved, renamed, or doesn't exist."
    : isResponseError && error.statusText
      ? error.statusText
      : error instanceof Error
        ? error.message
        : "An unexpected error occurred while loading this page.";

  return (
    <main className="min-h-screen bg-purple-50/40 dark:bg-slate-950 flex items-center justify-center px-6 py-16">
      <div className="max-w-lg w-full text-center bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-8 sm:p-12 shadow-xs">
        <span className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 font-bold text-sm mb-6">
          Error {statusCode}
        </span>

        <h1 className="font-extrabold text-3xl sm:text-4xl text-gray-900 dark:text-white mb-4">
          {title}
        </h1>

        <p className="text-gray-600 dark:text-slate-400 text-base leading-relaxed mb-8">
          {description}
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center justify-center gap-2 font-bold text-base text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-slate-800 hover:bg-purple-100 dark:hover:bg-slate-700 border border-purple-200 dark:border-slate-700 py-3 px-6 rounded-lg transition-colors"
          >
            <ArrowUturnLeftIcon className="h-5 w-5" aria-hidden="true" />
            Go Back
          </button>

          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 font-bold text-base text-white bg-purple-600 hover:bg-purple-700 py-3 px-6 rounded-lg transition-colors"
          >
            <HomeIcon className="h-5 w-5" aria-hidden="true" />
            Go Home
          </Link>
        </div>
      </div>
    </main>
  );
};

export default ErrorPage;
