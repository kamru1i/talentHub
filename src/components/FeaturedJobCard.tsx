import { Link } from "react-router-dom";
import {
  BookmarkIcon as BookmarkOutlineIcon,
  TrashIcon,
} from "@heroicons/react/24/outline";
import {
  BookmarkIcon as BookmarkSolidIcon,
  CheckCircleIcon,
  CurrencyDollarIcon,
  MapPinIcon,
} from "@heroicons/react/24/solid";
import type { Job } from "../types/job";
import { useJobs } from "../hooks/useJobs";
import CompanyBadge from "./CompanyBadge";

interface FeaturedJobCardProps {
  job: Job;
}

const FeaturedJobCard = ({ job }: FeaturedJobCardProps) => {
  const { savedJobIds, toggleSave, applications, deleteCustomJob } = useJobs();
  const isSaved = savedJobIds.includes(job.id);
  const application = applications[job.id];

  return (
    <article className="text-left border border-gray-200 dark:border-slate-800 rounded-2xl p-6 sm:p-7 h-full shadow-xs hover:shadow-md hover:border-purple-200 dark:hover:border-purple-700/70 transition-all flex flex-col bg-white dark:bg-slate-900">
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="flex items-center gap-3.5 min-w-0">
          <CompanyBadge
            initials={job.companyInitials}
            accent={job.companyAccent}
            companyName={job.companyName}
          />
          <div className="min-w-0">
            <p className="font-bold text-sm text-gray-900 dark:text-slate-100 truncate">
              {job.companyName}
            </p>
            <p className="text-xs font-medium text-gray-500 dark:text-slate-400">
              {job.category} · {job.experienceLevel}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {job.isCustom && (
            <button
              type="button"
              onClick={() => deleteCustomJob(job.id)}
              aria-label={`Delete posted job ${job.jobTitle}`}
              title="Delete posted job"
              className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
            >
              <TrashIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={() => toggleSave(job.id)}
            aria-pressed={isSaved}
            aria-label={isSaved ? "Remove bookmark" : "Save job"}
            title={isSaved ? "Remove bookmark" : "Save job"}
            className={`p-2 rounded-lg border transition-colors ${
              isSaved
                ? "text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-700 bg-purple-50 dark:bg-purple-950/60"
                : "text-gray-400 border-gray-200 dark:border-slate-700 hover:text-purple-600 dark:hover:text-purple-400 hover:border-purple-300"
            }`}
          >
            {isSaved ? (
              <BookmarkSolidIcon className="h-5 w-5" aria-hidden="true" />
            ) : (
              <BookmarkOutlineIcon className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <h3 className="font-extrabold text-xl sm:text-2xl text-gray-900 dark:text-white mb-2">
        {job.jobTitle}
      </h3>

      <div className="flex flex-wrap gap-2 mb-4">
        <span className="border rounded-md border-purple-500/70 dark:border-purple-500/60 text-purple-700 dark:text-purple-300 font-bold text-xs py-1 px-3">
          {job.jobStatus}
        </span>
        <span className="border rounded-md border-gray-300 dark:border-slate-700 text-gray-700 dark:text-slate-300 font-bold text-xs py-1 px-3">
          {job.jobType}
        </span>
        {job.isCustom && (
          <span className="rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-bold text-xs py-1 px-3">
            Posted by You
          </span>
        )}
        {application && (
          <span className="inline-flex items-center gap-1 rounded-md bg-purple-50 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 font-bold text-xs py-1 px-2.5">
            <CheckCircleIcon className="h-3.5 w-3.5" aria-hidden="true" />
            {application.stage}
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {job.skills.slice(0, 4).map((skill) => (
          <span
            key={skill}
            className="text-xs font-semibold px-2.5 py-1 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-slate-300"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 mb-6 text-gray-600 dark:text-slate-400 font-medium text-sm">
        <p className="inline-flex gap-1.5 items-center">
          <MapPinIcon
            className="h-4 w-4 shrink-0 text-gray-400"
            aria-hidden="true"
          />
          <span>{job.location}</span>
        </p>
        <p className="inline-flex gap-1.5 items-center">
          <CurrencyDollarIcon
            className="h-4 w-4 shrink-0 text-gray-400"
            aria-hidden="true"
          />
          <span>{job.salary} / yr</span>
        </p>
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 pt-4 border-t border-gray-100 dark:border-slate-800">
        <span className="text-xs font-medium text-gray-500 dark:text-slate-400">
          Posted {job.postedAt}
        </span>
        <Link
          to={`/viewDetails/${job.id}`}
          className="inline-flex items-center justify-center font-bold text-sm text-white bg-purple-600 hover:bg-purple-700 py-2.5 px-5 rounded-lg transition-colors"
        >
          View Details
        </Link>
      </div>
    </article>
  );
};

export default FeaturedJobCard;
