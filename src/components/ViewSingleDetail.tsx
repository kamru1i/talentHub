import { CheckIcon } from "@heroicons/react/24/solid";
import type { Job, JobApplication } from "../types/job";
import ViewSingleDetailsCard from "./ViewSingleDetailsCard";

interface ViewSingleDetailProps {
  singleJobDetail: Job;
  application?: JobApplication;
  onOpenApply: () => void;
}

const ViewSingleDetail = ({
  singleJobDetail,
  application,
  onOpenApply,
}: ViewSingleDetailProps) => {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 my-12 lg:my-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
      <div className="lg:col-span-8 text-left space-y-8">
        <div>
          <h2 className="font-extrabold text-xl text-gray-900 dark:text-white mb-3">
            Job Description
          </h2>
          <p className="text-base text-gray-600 dark:text-slate-300 leading-relaxed">
            {singleJobDetail.jobDescription}
          </p>
        </div>

        <div>
          <h2 className="font-extrabold text-xl text-gray-900 dark:text-white mb-3">
            Key Responsibilities
          </h2>
          <p className="text-base text-gray-600 dark:text-slate-300 leading-relaxed">
            {singleJobDetail.jobResponsibility}
          </p>
        </div>

        <div>
          <h2 className="font-extrabold text-xl text-gray-900 dark:text-white mb-3">
            Required Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {singleJobDetail.skills.map((skill) => (
              <span
                key={skill}
                className="px-3.5 py-1.5 rounded-full text-sm font-semibold bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/70 dark:bg-slate-900 p-5">
            <h2 className="font-extrabold text-base text-gray-900 dark:text-white mb-2">
              Educational Requirements
            </h2>
            <p className="text-sm text-gray-600 dark:text-slate-300 leading-relaxed">
              {singleJobDetail.educationalRequirements}
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/70 dark:bg-slate-900 p-5">
            <h2 className="font-extrabold text-base text-gray-900 dark:text-white mb-2">
              Experience
            </h2>
            <p className="text-sm text-gray-600 dark:text-slate-300 leading-relaxed">
              {singleJobDetail.experience}
            </p>
          </div>
        </div>

        {singleJobDetail.benefits.length > 0 && (
          <div>
            <h2 className="font-extrabold text-xl text-gray-900 dark:text-white mb-3">
              Benefits &amp; Perks
            </h2>
            <ul className="space-y-2.5">
              {singleJobDetail.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-gray-700 dark:text-slate-300"
                >
                  <CheckIcon
                    className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="lg:col-span-4">
        <ViewSingleDetailsCard
          singleJobDetail={singleJobDetail}
          application={application}
          onOpenApply={onOpenApply}
        />
      </div>
    </div>
  );
};

export default ViewSingleDetail;
