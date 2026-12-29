import { Link } from "react-router-dom";
import { CurrencyDollarIcon, MapPinIcon } from "@heroicons/react/24/solid";
import { PaperClipIcon } from "@heroicons/react/24/outline";
import type { ApplicationStage, Job, JobApplication } from "../types/job";
import { ALL_STAGES } from "../services/jobsFilter";
import CompanyBadge from "./CompanyBadge";

interface AppliedJobsCardProps {
  job: Job;
  application: JobApplication;
  onStageChange: (jobId: string, stage: ApplicationStage) => void;
  onWithdraw: (jobId: string) => void;
}

const STAGE_BADGE_CLASSES: Record<ApplicationStage, string> = {
  Applied:
    "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800",
  Interviewing:
    "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800",
  Offer:
    "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800",
  Rejected:
    "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/60 dark:text-red-300 dark:border-red-800",
};

const AppliedJobsCard = ({
  job,
  application,
  onStageChange,
  onWithdraw,
}: AppliedJobsCardProps) => {
  return (
    <article className="flex flex-col lg:flex-row justify-between lg:items-center gap-6 p-6 border border-gray-200 dark:border-slate-800 rounded-2xl mb-5 bg-white dark:bg-slate-900 shadow-xs hover:shadow-md transition-shadow">
      <div className="flex flex-col sm:flex-row items-start gap-5 min-w-0 flex-1">
        <CompanyBadge
          initials={job.companyInitials}
          accent={job.companyAccent}
          companyName={job.companyName}
          size="lg"
        />

        <div className="text-left min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2.5 mb-1">
            <h2 className="font-extrabold text-xl sm:text-2xl text-gray-900 dark:text-white">
              {job.jobTitle}
            </h2>
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${STAGE_BADGE_CLASSES[application.stage]}`}
            >
              {application.stage}
            </span>
          </div>

          <p className="font-semibold text-base text-gray-500 dark:text-slate-400">
            {job.companyName} · Applied{" "}
            {new Date(application.appliedAt).toLocaleDateString()}
          </p>

          <div className="flex flex-wrap gap-3 my-3 text-gray-600 dark:text-slate-400 font-medium text-sm">
            <span className="border rounded-md border-purple-500/60 text-purple-700 dark:text-purple-300 font-bold text-xs py-1 px-3">
              {job.jobStatus}
            </span>
            <span className="border rounded-md border-gray-300 dark:border-slate-700 text-gray-700 dark:text-slate-300 font-bold text-xs py-1 px-3">
              {job.jobType}
            </span>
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

          {(application.resumeFileName || application.coverNote) && (
            <div className="mt-2 space-y-1 text-xs text-gray-600 dark:text-slate-400 bg-gray-50 dark:bg-slate-800/70 rounded-lg p-3 border border-gray-100 dark:border-slate-700/70">
              {application.resumeFileName && (
                <p className="inline-flex items-center gap-1.5 font-semibold text-gray-700 dark:text-slate-200">
                  <PaperClipIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{application.resumeFileName}</span>
                </p>
              )}
              {application.coverNote && (
                <p className="line-clamp-2 italic">
                  &ldquo;{application.coverNote}&rdquo;
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
        <div className="flex flex-col gap-1">
          <label
            htmlFor={`stage-${job.id}`}
            className="text-[11px] font-bold uppercase tracking-wide text-gray-500 dark:text-slate-400"
          >
            Stage
          </label>
          <select
            id={`stage-${job.id}`}
            aria-label={`Application stage for ${job.jobTitle}`}
            value={application.stage}
            onChange={(e) =>
              onStageChange(job.id, e.target.value as ApplicationStage)
            }
            className="rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm font-bold text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            {ALL_STAGES.map((stage) => (
              <option key={stage} value={stage}>
                {stage}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end gap-2 sm:pt-4">
          <Link
            to={`/viewDetails/${job.id}`}
            className="inline-flex items-center justify-center font-bold text-sm text-white bg-purple-600 hover:bg-purple-700 py-2.5 px-4 rounded-lg transition-colors whitespace-nowrap"
          >
            View Details
          </Link>
          <button
            type="button"
            onClick={() => onWithdraw(job.id)}
            className="inline-flex items-center justify-center font-bold text-sm text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900 hover:bg-red-50 dark:hover:bg-red-950/40 py-2.5 px-4 rounded-lg transition-colors whitespace-nowrap"
          >
            Withdraw
          </button>
        </div>
      </div>
    </article>
  );
};

export default AppliedJobsCard;
