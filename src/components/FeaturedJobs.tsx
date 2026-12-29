import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";
import type {
  Job,
  JobCategoryName,
  JobSortOption,
  JobStatus,
  JobType,
} from "../types/job";
import { filterAndSortJobs } from "../services/jobsFilter";
import FeaturedJobCard from "./FeaturedJobCard";

interface FeaturedJobsProps {
  jobs: Job[];
  selectedCategory: JobCategoryName | "All";
  onCategoryChange: (category: JobCategoryName | "All") => void;
}

const WORK_MODE_CHIPS: readonly (JobStatus | "All")[] = [
  "All",
  "Remote",
  "Hybrid",
  "Onsite",
];

const JOB_TYPE_OPTIONS: readonly (JobType | "All")[] = [
  "All",
  "Full Time",
  "Part Time",
  "Contract",
];

const FeaturedJobs = ({
  jobs,
  selectedCategory,
  onCategoryChange,
}: FeaturedJobsProps) => {
  const location = useLocation();
  const [query, setQuery] = useState("");
  const [jobStatus, setJobStatus] = useState<JobStatus | "All">("All");
  const [jobType, setJobType] = useState<JobType | "All">("All");
  const [sort, setSort] = useState<JobSortOption>("default");
  const [showAll, setShowAll] = useState(false);

  const hasActiveFilters =
    query.trim().length > 0 ||
    selectedCategory !== "All" ||
    jobStatus !== "All" ||
    jobType !== "All" ||
    sort !== "default";

  const filteredJobs = useMemo(
    () =>
      filterAndSortJobs(jobs, {
        query,
        category: selectedCategory,
        jobStatus,
        jobType,
        sort,
      }),
    [jobs, query, selectedCategory, jobStatus, jobType, sort]
  );

  const visibleJobs =
    showAll || hasActiveFilters ? filteredJobs : filteredJobs.slice(0, 6);

  useEffect(() => {
    if (location.hash === "#featured-jobs") {
      const target = document.getElementById("featured-jobs");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [location.hash]);

  const handleResetFilters = () => {
    setQuery("");
    setJobStatus("All");
    setJobType("All");
    setSort("default");
    onCategoryChange("All");
  };

  return (
    <section
      id="featured-jobs"
      className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 scroll-mt-24 mb-20 lg:mb-28"
    >
      <div className="text-center mb-10">
        <h2 className="font-extrabold text-3xl sm:text-4xl text-gray-900 dark:text-white mb-3">
          Featured Jobs
        </h2>
        <p className="font-medium text-base text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">
          Filter by skill, title, location, work mode, or compensation to find
          your next opportunity.
        </p>
      </div>

      {/* Interactive Search & Filter Toolbar */}
      <div className="rounded-2xl bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 p-4 sm:p-6 mb-8 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-6 relative">
            <MagnifyingGlassIcon
              className="h-5 w-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, company, location, or skill..."
              aria-label="Search jobs"
              className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 pl-11 pr-10 py-2.5 text-sm text-gray-900 dark:text-slate-100 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 dark:hover:text-slate-200"
              >
                <XMarkIcon className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="md:col-span-3">
            <select
              value={jobType}
              onChange={(e) => setJobType(e.target.value as JobType | "All")}
              aria-label="Filter by job type"
              className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm font-medium text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              {JOB_TYPE_OPTIONS.map((type) => (
                <option key={type} value={type}>
                  {type === "All" ? "All Job Types" : type}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as JobSortOption)}
              aria-label="Sort jobs"
              className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm font-medium text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="default">Sort: Featured</option>
              <option value="salary-desc">Salary: High to Low</option>
              <option value="salary-asc">Salary: Low to High</option>
              <option value="newest">Date: Newest First</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            {WORK_MODE_CHIPS.map((mode) => {
              const active = jobStatus === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setJobStatus(mode)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                    active
                      ? "bg-purple-600 text-white border-purple-600"
                      : "bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-300 border-gray-200 dark:border-slate-700 hover:border-purple-400"
                  }`}
                >
                  {mode}
                </button>
              );
            })}

            {selectedCategory !== "All" && (
              <button
                type="button"
                onClick={() => onCategoryChange("All")}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800"
              >
                <span>{selectedCategory}</span>
                <XMarkIcon className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-4 text-sm">
            <span className="font-semibold text-gray-600 dark:text-slate-400">
              Showing {visibleJobs.length} of {filteredJobs.length} roles
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="font-bold text-purple-600 dark:text-purple-400 hover:underline"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {visibleJobs.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 dark:border-slate-700 bg-gray-50/70 dark:bg-slate-900/50 p-12 text-center">
          <h3 className="font-extrabold text-xl text-gray-900 dark:text-white mb-2">
            No matching roles found
          </h3>
          <p className="text-sm text-gray-600 dark:text-slate-400 mb-6">
            Try loosening your search terms or clearing active filters.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center justify-center font-bold text-sm text-white bg-purple-600 hover:bg-purple-700 px-6 py-2.5 rounded-lg transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {visibleJobs.map((job) => (
              <FeaturedJobCard key={job.id} job={job} />
            ))}
          </div>

          {!hasActiveFilters && filteredJobs.length > 6 && (
            <div className="text-center mt-10">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="font-bold text-base text-white bg-purple-600 hover:bg-purple-700 py-3.5 px-8 rounded-lg transition-colors shadow-xs"
              >
                {showAll
                  ? "Show Less"
                  : `Show All ${filteredJobs.length} Roles`}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default FeaturedJobs;
