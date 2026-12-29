import { Link } from "react-router-dom";
import {
  BriefcaseIcon,
  BuildingOffice2Icon,
  CalendarDaysIcon,
  CurrencyDollarIcon,
  EnvelopeIcon,
  MapPinIcon,
  PhoneIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import type { Job, JobApplication } from "../types/job";

interface ViewSingleDetailsCardProps {
  singleJobDetail: Job;
  application?: JobApplication;
  onOpenApply: () => void;
}

const ViewSingleDetailsCard = ({
  singleJobDetail,
  application,
  onOpenApply,
}: ViewSingleDetailsCardProps) => {
  const {
    salary,
    jobTitle,
    contactInformation,
    location,
    experienceLevel,
    companySize,
    postedAt,
  } = singleJobDetail;

  return (
    <aside className="lg:sticky lg:top-28">
      <div className="bg-purple-50 dark:bg-slate-900 border border-purple-100 dark:border-slate-800 p-6 sm:p-7 rounded-2xl mb-5">
        <div>
          <h2 className="font-extrabold text-lg text-gray-900 dark:text-white border-b border-purple-200 dark:border-slate-700 pb-3">
            Role Summary
          </h2>
          <div className="mt-4 space-y-3.5 text-sm">
            <p className="flex items-start gap-3">
              <CurrencyDollarIcon
                className="w-5 h-5 shrink-0 text-purple-600 dark:text-purple-400 mt-0.5"
                aria-hidden="true"
              />
              <span className="min-w-0 break-words">
                <span className="font-bold text-gray-900 dark:text-white">
                  Salary:{" "}
                </span>
                <span className="text-gray-600 dark:text-slate-300">
                  {salary} (Per Year)
                </span>
              </span>
            </p>
            <p className="flex items-start gap-3">
              <BriefcaseIcon
                className="w-5 h-5 shrink-0 text-purple-600 dark:text-purple-400 mt-0.5"
                aria-hidden="true"
              />
              <span className="min-w-0 break-words">
                <span className="font-bold text-gray-900 dark:text-white">
                  Job Title:{" "}
                </span>
                <span className="text-gray-600 dark:text-slate-300">
                  {jobTitle}
                </span>
              </span>
            </p>
            <p className="flex items-start gap-3">
              <SparklesIcon
                className="w-5 h-5 shrink-0 text-purple-600 dark:text-purple-400 mt-0.5"
                aria-hidden="true"
              />
              <span className="min-w-0 break-words">
                <span className="font-bold text-gray-900 dark:text-white">
                  Level:{" "}
                </span>
                <span className="text-gray-600 dark:text-slate-300">
                  {experienceLevel}
                </span>
              </span>
            </p>
            <p className="flex items-start gap-3">
              <BuildingOffice2Icon
                className="w-5 h-5 shrink-0 text-purple-600 dark:text-purple-400 mt-0.5"
                aria-hidden="true"
              />
              <span className="min-w-0 break-words">
                <span className="font-bold text-gray-900 dark:text-white">
                  Team Size:{" "}
                </span>
                <span className="text-gray-600 dark:text-slate-300">
                  {companySize}
                </span>
              </span>
            </p>
            <p className="flex items-start gap-3">
              <CalendarDaysIcon
                className="w-5 h-5 shrink-0 text-purple-600 dark:text-purple-400 mt-0.5"
                aria-hidden="true"
              />
              <span className="min-w-0 break-words">
                <span className="font-bold text-gray-900 dark:text-white">
                  Posted:{" "}
                </span>
                <span className="text-gray-600 dark:text-slate-300">
                  {postedAt}
                </span>
              </span>
            </p>
          </div>
        </div>

        <div className="mt-7">
          <h2 className="font-extrabold text-lg text-gray-900 dark:text-white border-b border-purple-200 dark:border-slate-700 pb-3">
            Contact Information
          </h2>
          <div className="mt-4 space-y-3.5 text-sm">
            <p className="flex items-start gap-3">
              <PhoneIcon
                className="w-5 h-5 shrink-0 text-purple-600 dark:text-purple-400 mt-0.5"
                aria-hidden="true"
              />
              <span className="min-w-0 break-words">
                <span className="font-bold text-gray-900 dark:text-white">
                  Phone:{" "}
                </span>
                <span className="text-gray-600 dark:text-slate-300">
                  {contactInformation.phone}
                </span>
              </span>
            </p>
            <p className="flex items-start gap-3">
              <EnvelopeIcon
                className="w-5 h-5 shrink-0 text-purple-600 dark:text-purple-400 mt-0.5"
                aria-hidden="true"
              />
              <span className="min-w-0 break-all">
                <span className="font-bold text-gray-900 dark:text-white">
                  Email:{" "}
                </span>
                <span className="text-gray-600 dark:text-slate-300">
                  {contactInformation.email}
                </span>
              </span>
            </p>
            <p className="flex items-start gap-3">
              <MapPinIcon
                className="w-5 h-5 shrink-0 text-purple-600 dark:text-purple-400 mt-0.5"
                aria-hidden="true"
              />
              <span className="min-w-0 break-words">
                <span className="font-bold text-gray-900 dark:text-white">
                  Location:{" "}
                </span>
                <span className="text-gray-600 dark:text-slate-300">
                  {location}
                </span>
              </span>
            </p>
          </div>
        </div>
      </div>

      {application ? (
        <div className="space-y-3">
          <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 p-4 text-sm">
            <div className="flex items-center gap-2 font-extrabold text-emerald-700 dark:text-emerald-300 mb-1">
              <CheckCircleIcon className="h-5 w-5" aria-hidden="true" />
              <span>Application Submitted</span>
            </div>
            <p className="text-emerald-800/80 dark:text-emerald-200/80">
              Current stage: <strong>{application.stage}</strong> ·{" "}
              {new Date(application.appliedAt).toLocaleDateString()}
            </p>
          </div>

          <Link
            to="/appliedJobs"
            className="w-full py-3.5 px-6 font-bold text-base rounded-lg transition-colors inline-flex items-center justify-center text-white bg-purple-600 hover:bg-purple-700"
          >
            Track in Applied Jobs
          </Link>
        </div>
      ) : (
        <button
          type="button"
          onClick={onOpenApply}
          className="w-full py-4 px-6 font-bold text-base rounded-lg transition-colors inline-flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 text-white shadow-xs"
        >
          Apply Now
        </button>
      )}
    </aside>
  );
};

export default ViewSingleDetailsCard;
