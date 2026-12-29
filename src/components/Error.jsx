import {
  Link,
  isRouteErrorResponse,
  useNavigate,
  useRouteError,
} from "react-router-dom";
import { ArrowUturnLeftIcon, HomeIcon } from "@heroicons/react/24/solid";

const Error = () => {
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
    <main className="min-h-screen bg-purple-50/40 flex items-center justify-center px-6 py-16">
      <div className="max-w-lg w-full text-center bg-white border border-gray-200 rounded-2xl p-8 sm:p-12 shadow-xs">
        <span className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-purple-100 text-purple-700 font-bold text-sm mb-6">
          Error {statusCode}
        </span>

        <h1 className="font-extrabold text-3xl sm:text-4xl text-gray-900 mb-4">
          {title}
        </h1>

        <p className="text-gray-600 text-base leading-relaxed mb-8">
          {description}
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center justify-center gap-2 font-bold text-base text-purple-700 bg-purple-50 hover:bg-purple-100 border border-purple-200 py-3 px-6 rounded-lg transition-colors"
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

export default Error;
