import { MapPinIcon, CurrencyDollarIcon } from "@heroicons/react/24/solid";
import { Link } from "react-router-dom";

const AppliedJobsCard = ({ singleAppliedData, onRemove }) => {
  const {
    id,
    companyLogo,
    jobTitle,
    companyName,
    jobStatus,
    jobType,
    location,
    salary,
  } = singleAppliedData;

  return (
    <article className="flex flex-col md:flex-row justify-between md:items-center gap-6 p-6 border border-gray-200 rounded-xl mb-6 bg-white shadow-xs hover:shadow-md transition-shadow">
      <div className="flex flex-col md:flex-row items-start md:items-center gap-6 min-w-0">
        <div className="w-full md:w-48 h-32 md:h-40 rounded-lg bg-gray-100 flex justify-center items-center p-4 shrink-0">
          <img
            className="max-h-14 max-w-36 object-contain"
            src={companyLogo}
            alt={`${companyName} logo`}
          />
        </div>

        <div className="text-left min-w-0">
          <h2 className="font-extrabold text-2xl text-gray-900 mb-1">
            {jobTitle}
          </h2>
          <p className="font-semibold text-lg text-gray-500">{companyName}</p>

          <div className="flex flex-wrap gap-3 my-4">
            <span className="border rounded-md border-purple-500 text-purple-600 font-bold text-sm py-1.5 px-4">
              {jobStatus}
            </span>
            <span className="border rounded-md border-purple-500 text-purple-600 font-bold text-sm py-1.5 px-4">
              {jobType}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-gray-600 font-medium text-base">
            <p className="inline-flex gap-2 items-center">
              <MapPinIcon
                className="h-5 w-5 shrink-0 text-gray-400"
                aria-hidden="true"
              />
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
        </div>
      </div>

      <div className="flex flex-row md:flex-col lg:flex-row items-center gap-3 shrink-0">
        <Link
          to={`/viewDetails/${id}`}
          className="inline-flex items-center justify-center font-bold text-base text-white bg-purple-600 hover:bg-purple-700 py-3 px-5 rounded-lg transition-colors whitespace-nowrap"
        >
          View Details
        </Link>
        <button
          type="button"
          onClick={() => onRemove(id)}
          className="inline-flex items-center justify-center font-bold text-base text-red-600 border border-red-200 hover:bg-red-50 py-3 px-5 rounded-lg transition-colors whitespace-nowrap"
        >
          Remove
        </button>
      </div>
    </article>
  );
};

export default AppliedJobsCard;
