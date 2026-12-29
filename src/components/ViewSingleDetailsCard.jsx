import {
  BriefcaseIcon,
  CurrencyDollarIcon,
  EnvelopeIcon,
  MapPinIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";
import { CheckCircleIcon } from "@heroicons/react/24/solid";

const ViewSingleDetailsCard = ({
  singleJobDetail,
  handleApplyNow,
  applied,
}) => {
  const { salary, jobTitle, contactInformation, location, id } =
    singleJobDetail;

  return (
    <aside className="lg:sticky lg:top-8">
      <div className="bg-purple-50 border border-purple-100 p-6 sm:p-8 rounded-xl mb-5">
        <div>
          <h2 className="font-extrabold text-xl text-gray-900 border-b border-purple-200 pb-4">
            Job Details
          </h2>
          <div className="mt-5 space-y-4 text-base">
            <p className="flex items-start gap-3">
              <CurrencyDollarIcon
                className="w-5 h-5 shrink-0 text-purple-600 mt-0.5"
                aria-hidden="true"
              />
              <span className="min-w-0 break-words">
                <span className="font-bold text-gray-900">Salary: </span>
                <span className="text-gray-600">{salary} (Per Year)</span>
              </span>
            </p>
            <p className="flex items-start gap-3">
              <BriefcaseIcon
                className="w-5 h-5 shrink-0 text-purple-600 mt-0.5"
                aria-hidden="true"
              />
              <span className="min-w-0 break-words">
                <span className="font-bold text-gray-900">Job Title: </span>
                <span className="text-gray-600">{jobTitle}</span>
              </span>
            </p>
          </div>
        </div>

        <div className="mt-8">
          <h2 className="font-extrabold text-xl text-gray-900 border-b border-purple-200 pb-4">
            Contact Information
          </h2>
          <div className="mt-5 space-y-4 text-base">
            <p className="flex items-start gap-3">
              <PhoneIcon
                className="w-5 h-5 shrink-0 text-purple-600 mt-0.5"
                aria-hidden="true"
              />
              <span className="min-w-0 break-words">
                <span className="font-bold text-gray-900">Phone: </span>
                <span className="text-gray-600">
                  {contactInformation.phone}
                </span>
              </span>
            </p>
            <p className="flex items-start gap-3">
              <EnvelopeIcon
                className="w-5 h-5 shrink-0 text-purple-600 mt-0.5"
                aria-hidden="true"
              />
              <span className="min-w-0 break-words">
                <span className="font-bold text-gray-900">Email: </span>
                <span className="text-gray-600">
                  {contactInformation.email}
                </span>
              </span>
            </p>
            <p className="flex items-start gap-3">
              <MapPinIcon
                className="w-5 h-5 shrink-0 text-purple-600 mt-0.5"
                aria-hidden="true"
              />
              <span className="min-w-0 break-words">
                <span className="font-bold text-gray-900">Address: </span>
                <span className="text-gray-600">{location}</span>
              </span>
            </p>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => handleApplyNow(id)}
        className={`w-full py-4 px-6 font-bold text-lg rounded-lg transition-colors inline-flex items-center justify-center gap-2 ${
          applied
            ? "bg-purple-100 text-purple-700 border border-purple-300 hover:bg-purple-200"
            : "bg-purple-600 hover:bg-purple-700 text-white shadow-xs"
        }`}
      >
        {applied && (
          <CheckCircleIcon className="h-5 w-5" aria-hidden="true" />
        )}
        {applied ? "Already Applied" : "Apply Now"}
      </button>
    </aside>
  );
};

export default ViewSingleDetailsCard;
