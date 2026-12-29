import { MapPinIcon, CurrencyDollarIcon } from "@heroicons/react/24/solid";
import { Link } from "react-router-dom";

const FeaturedJobCard = ({ singleJobData }) => {
  const {
    id,
    companyLogo,
    jobTitle,
    companyName,
    jobStatus,
    jobType,
    location,
    salary,
  } = singleJobData;

  return (
    <article className="text-left border border-gray-200 rounded-xl p-6 sm:p-8 h-full shadow-xs hover:shadow-md transition-shadow flex flex-col bg-white">
      <div className="h-12 flex items-center mb-6">
        <img
          className="h-10 max-w-36 object-contain object-left"
          src={companyLogo}
          alt={`${companyName} logo`}
        />
      </div>

      <h3 className="font-extrabold text-2xl text-gray-900 mb-1.5">
        {jobTitle}
      </h3>
      <p className="font-semibold text-lg text-gray-500">{companyName}</p>

      <div className="flex flex-wrap gap-3 my-4">
        <span className="border rounded-md border-purple-500 text-purple-600 font-bold text-sm py-1.5 px-4">
          {jobStatus}
        </span>
        <span className="border rounded-md border-purple-500 text-purple-600 font-bold text-sm py-1.5 px-4">
          {jobType}
        </span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6 mb-6 text-gray-600 font-medium text-base">
        <p className="inline-flex gap-2 items-center">
          <MapPinIcon className="h-5 w-5 shrink-0 text-gray-400" aria-hidden="true" />
          <span>{location}</span>
        </p>
        <p className="inline-flex gap-2 items-center">
          <CurrencyDollarIcon
            className="h-5 w-5 shrink-0 text-gray-400"
            aria-hidden="true"
          />
          <span>Salary: {salary}</span>
        </p>
      </div>

      <div className="mt-auto">
        <Link
          to={`/viewDetails/${id}`}
          className="inline-flex items-center justify-center font-bold text-base text-white bg-purple-600 hover:bg-purple-700 py-3 px-6 rounded-lg transition-colors"
        >
          View Details
        </Link>
      </div>
    </article>
  );
};

export default FeaturedJobCard;
