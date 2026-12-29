import { useEffect, useRef, useState } from "react";
import { Link, useLoaderData } from "react-router-dom";
import { ChevronDownIcon } from "@heroicons/react/24/solid";
import { getAppliedJob, removeFromDb } from "../utilities/fakedb";
import AppliedJobsCard from "./AppliedJobsCard";

const FILTER_OPTIONS = ["All", "Remote", "Onsite"];

const AppliedJobs = () => {
  const jobsData = useLoaderData();
  const [appliedData, setAppliedData] = useState([]);
  const [filterStatus, setFilterStatus] = useState("All");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const storedJobs = getAppliedJob();
    const matchedJobs = jobsData.filter((job) => Boolean(storedJobs[job.id]));
    setAppliedData(matchedJobs);
  }, [jobsData]);

  useEffect(() => {
    if (!dropdownOpen) return;

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [dropdownOpen]);

  const displayedJobs =
    filterStatus === "All"
      ? appliedData
      : appliedData.filter((job) => job.jobStatus === filterStatus);

  const handleSelectFilter = (status) => {
    setFilterStatus(status);
    setDropdownOpen(false);
  };

  const handleRemoveJob = (id) => {
    if (removeFromDb(id)) {
      setAppliedData((prev) => prev.filter((job) => job.id !== id));
    }
  };

  return (
    <section className="mb-20 lg:mb-28">
      <div className="bg-purple-50 py-14 lg:py-20 px-6 text-center">
        <h1 className="font-extrabold text-3xl sm:text-4xl text-gray-900">
          Applied Jobs
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mt-12 lg:mt-16">
        {appliedData.length > 0 && (
          <div className="flex justify-end mb-8">
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-haspopup="listbox"
                aria-expanded={dropdownOpen}
                className="py-3 px-5 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-lg font-semibold text-base text-gray-800 inline-flex gap-2 items-center transition-colors"
              >
                <span>Filter By: {filterStatus}</span>
                <ChevronDownIcon
                  className={`h-5 w-5 transition-transform ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {dropdownOpen && (
                <ul
                  role="listbox"
                  aria-label="Filter applied jobs by work mode"
                  className="absolute right-0 mt-2 w-44 rounded-lg border border-gray-200 bg-white shadow-lg py-1.5 z-20"
                >
                  {FILTER_OPTIONS.map((option) => (
                    <li key={option} role="option" aria-selected={filterStatus === option}>
                      <button
                        type="button"
                        onClick={() => handleSelectFilter(option)}
                        className={`w-full text-left px-4 py-2.5 text-sm font-semibold transition-colors ${
                          filterStatus === option
                            ? "bg-purple-50 text-purple-700"
                            : "text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        {option}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {appliedData.length === 0 ? (
          <div className="border border-dashed border-gray-300 rounded-2xl p-10 sm:p-16 text-center bg-gray-50/60">
            <h2 className="font-extrabold text-2xl text-gray-900 mb-2">
              No Applications Yet
            </h2>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              You haven&apos;t applied to any jobs yet. Explore featured
              opportunities and apply to start tracking them here.
            </p>
            <Link
              to="/#featured-jobs"
              className="inline-flex items-center justify-center font-bold text-base text-white bg-purple-600 hover:bg-purple-700 py-3 px-6 rounded-lg transition-colors"
            >
              Explore Featured Jobs
            </Link>
          </div>
        ) : displayedJobs.length === 0 ? (
          <div className="border border-dashed border-gray-300 rounded-2xl p-10 sm:p-16 text-center bg-gray-50/60">
            <h2 className="font-extrabold text-2xl text-gray-900 mb-2">
              No {filterStatus} Jobs Found
            </h2>
            <p className="text-gray-600 mb-6">
              No {filterStatus} jobs in your applications.
            </p>
            <button
              type="button"
              onClick={() => setFilterStatus("All")}
              className="inline-flex items-center justify-center font-bold text-base text-purple-700 bg-purple-100 hover:bg-purple-200 py-3 px-6 rounded-lg transition-colors"
            >
              Show All Applications
            </button>
          </div>
        ) : (
          <div>
            {displayedJobs.map((job) => (
              <AppliedJobsCard
                key={job.id}
                singleAppliedData={job}
                onRemove={handleRemoveJob}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AppliedJobs;
