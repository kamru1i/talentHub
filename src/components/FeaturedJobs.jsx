import { useEffect, useState } from "react";
import { useLoaderData, useLocation } from "react-router-dom";
import FeaturedJobCard from "./FeaturedJobCard";

const FeaturedJobs = () => {
  const jobsData = useLoaderData();
  const location = useLocation();
  const [showAll, setShowAll] = useState(false);

  const visibleJobs = showAll ? jobsData : jobsData.slice(0, 4);

  useEffect(() => {
    if (location.hash === "#featured-jobs") {
      const target = document.getElementById("featured-jobs");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [location.hash]);

  return (
    <section
      id="featured-jobs"
      className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 scroll-mt-8 text-center mb-20 lg:mb-28"
    >
      <h2 className="font-extrabold text-3xl sm:text-4xl text-gray-900 mb-3">
        Featured Jobs
      </h2>
      <p className="font-medium text-base text-gray-600 max-w-2xl mx-auto">
        Explore thousands of job opportunities with all the information you
        need. It&apos;s your future.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 my-10">
        {visibleJobs.map((job) => (
          <FeaturedJobCard key={job.id} singleJobData={job} />
        ))}
      </div>

      {jobsData.length > 4 && (
        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="font-bold text-lg text-white bg-purple-600 hover:bg-purple-700 py-3.5 px-7 rounded-lg transition-colors shadow-xs"
        >
          {showAll ? "See Less" : "See All Jobs"}
        </button>
      )}
    </section>
  );
};

export default FeaturedJobs;
