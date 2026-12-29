import { PlusIcon, SparklesIcon } from "@heroicons/react/24/outline";
import type { Job } from "../types/job";
import { useJobs } from "../hooks/useJobs";

interface BannerProps {
  jobs: Job[];
}

const Banner = ({ jobs }: BannerProps) => {
  const { openPostModal } = useJobs();
  const totalRoles = jobs.length;
  const remoteHybridCount = jobs.filter(
    (job) => job.jobStatus === "Remote" || job.jobStatus === "Hybrid"
  ).length;
  const remoteShare =
    totalRoles > 0 ? Math.round((remoteHybridCount / totalRoles) * 100) : 0;

  return (
    <section className="bg-gradient-to-b from-purple-50 via-purple-50/70 to-white dark:from-slate-900 dark:via-slate-900/90 dark:to-slate-950 overflow-hidden border-b border-purple-100/70 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:pt-12 lg:pb-0 flex flex-col-reverse lg:flex-row justify-between items-center gap-10">
        <div className="w-full lg:w-6/12 text-center lg:text-left lg:pb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100/90 dark:bg-purple-950/70 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 text-xs font-bold mb-6">
            <SparklesIcon className="h-4 w-4" aria-hidden="true" />
            <span>TalentHub v2.0 · Live Market Analytics</span>
          </div>

          <h1 className="font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] text-gray-900 dark:text-white tracking-tight">
            One Step <br />
            Closer To Your <br />
            <span className="text-purple-600 dark:text-purple-400">
              Dream Job
            </span>
          </h1>

          <p className="font-medium text-base sm:text-lg text-gray-600 dark:text-slate-300 leading-relaxed my-6 max-w-xl mx-auto lg:mx-0">
            Search curated roles with transparent salary ranges, inspect live
            market analytics, and manage your entire application pipeline from
            bookmark to offer.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
            <a
              href="#featured-jobs"
              className="w-full sm:w-auto inline-flex items-center justify-center font-bold text-base text-white bg-purple-600 hover:bg-purple-700 px-7 py-3.5 rounded-lg transition-colors shadow-xs"
            >
              Explore Roles
            </a>
            <button
              type="button"
              onClick={openPostModal}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 font-bold text-base text-purple-700 dark:text-purple-300 bg-white dark:bg-slate-900 hover:bg-purple-50 dark:hover:bg-slate-800 border border-purple-200 dark:border-slate-700 px-6 py-3.5 rounded-lg transition-colors"
            >
              <PlusIcon className="h-5 w-5" aria-hidden="true" />
              Post a Job
            </button>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 pt-6 border-t border-purple-200/70 dark:border-slate-800">
            <div>
              <dt className="text-xs font-semibold text-gray-500 dark:text-slate-400">
                Open Roles
              </dt>
              <dd className="text-2xl font-extrabold text-gray-900 dark:text-white mt-0.5">
                {totalRoles}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-gray-500 dark:text-slate-400">
                Salary Data
              </dt>
              <dd className="text-2xl font-extrabold text-purple-600 dark:text-purple-400 mt-0.5">
                100%
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-gray-500 dark:text-slate-400">
                Remote/Hybrid
              </dt>
              <dd className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-0.5">
                {remoteShare}%
              </dd>
            </div>
          </dl>
        </div>

        <div className="w-full lg:w-6/12 flex justify-center lg:justify-end">
          <img
            className="w-full max-w-md lg:max-w-xl h-auto object-contain drop-shadow-sm"
            src="/Header-image.png"
            alt="Professional smiling in hero banner"
          />
        </div>
      </div>
    </section>
  );
};

export default Banner;
