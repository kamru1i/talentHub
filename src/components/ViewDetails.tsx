import { useState } from "react";
import { Link, useLoaderData, useParams } from "react-router-dom";
import { BookmarkIcon as BookmarkOutlineIcon } from "@heroicons/react/24/outline";
import { BookmarkIcon as BookmarkSolidIcon } from "@heroicons/react/24/solid";
import type { Job } from "../types/job";
import { useJobs } from "../hooks/useJobs";
import CompanyBadge from "./CompanyBadge";
import ViewSingleDetail from "./ViewSingleDetail";
import ApplyModal from "./ApplyModal";

const ViewDetails = () => {
  const { id } = useParams();
  const loaderJobs = useLoaderData() as Job[];
  const { mergeJobs, applications, savedJobIds, toggleSave } = useJobs();
  const [applyModalOpen, setApplyModalOpen] = useState(false);

  const allJobs = mergeJobs(loaderJobs);
  const singleJobDetail = allJobs.find((job) => job.id === id);

  if (!singleJobDetail) {
    return (
      <section className="max-w-3xl mx-auto px-6 py-24 text-center">
        <div className="bg-purple-50 dark:bg-slate-900 border border-purple-100 dark:border-slate-800 rounded-2xl p-10">
          <h1 className="font-extrabold text-3xl text-gray-900 dark:text-white mb-3">
            Job Not Found
          </h1>
          <p className="text-gray-600 dark:text-slate-400 mb-8">
            We couldn&apos;t find a job listing matching ID &ldquo;{id}&rdquo;.
            It may have been removed or the link may be incorrect.
          </p>
          <Link
            to="/#featured-jobs"
            className="inline-flex items-center justify-center font-bold text-base text-white bg-purple-600 hover:bg-purple-700 py-3 px-6 rounded-lg transition-colors"
          >
            Browse All Jobs
          </Link>
        </div>
      </section>
    );
  }

  const application = applications[singleJobDetail.id];
  const isSaved = savedJobIds.includes(singleJobDetail.id);

  return (
    <section>
      <div className="bg-purple-50 dark:bg-slate-900 border-b border-purple-100 dark:border-slate-800 py-12 lg:py-16 px-6">
        <div className="max-w-7xl mx-auto sm:px-2 lg:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <CompanyBadge
              initials={singleJobDetail.companyInitials}
              accent={singleJobDetail.companyAccent}
              companyName={singleJobDetail.companyName}
              size="lg"
            />
            <div>
              <h1 className="font-extrabold text-2xl sm:text-4xl text-gray-900 dark:text-white">
                {singleJobDetail.jobTitle}
              </h1>
              <p className="font-medium text-base text-gray-600 dark:text-slate-300 mt-1">
                {singleJobDetail.companyName} · {singleJobDetail.location} ·{" "}
                {singleJobDetail.jobStatus}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => toggleSave(singleJobDetail.id)}
            aria-pressed={isSaved}
            className={`self-start sm:self-auto inline-flex items-center gap-2 font-bold text-sm px-4 py-2.5 rounded-lg border transition-colors ${
              isSaved
                ? "bg-purple-600 text-white border-purple-600"
                : "bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-200 border-gray-300 dark:border-slate-700 hover:border-purple-400"
            }`}
          >
            {isSaved ? (
              <BookmarkSolidIcon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <BookmarkOutlineIcon className="h-4 w-4" aria-hidden="true" />
            )}
            {isSaved ? "Saved" : "Save Job"}
          </button>
        </div>
      </div>

      <ViewSingleDetail
        singleJobDetail={singleJobDetail}
        application={application}
        onOpenApply={() => setApplyModalOpen(true)}
      />

      <ApplyModal
        job={singleJobDetail}
        isOpen={applyModalOpen}
        onClose={() => setApplyModalOpen(false)}
      />
    </section>
  );
};

export default ViewDetails;
