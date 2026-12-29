import { useEffect, useState } from "react";
import JobCategoryCard from "./JobCategoryCard";

const JobCategory = () => {
  const [categoryList, setCategoryList] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/categoryList.json", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load job categories.");
        }
        return res.json();
      })
      .then((data) => {
        setCategoryList(data);
        setError(null);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      });

    return () => controller.abort();
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mt-20 lg:mt-28 text-center">
      <h2 className="font-extrabold text-3xl sm:text-4xl text-gray-900 mb-3">
        Job Category List
      </h2>
      <p className="font-medium text-base text-gray-600 max-w-2xl mx-auto">
        Explore thousands of job opportunities with all the information you
        need. It&apos;s your future.
      </p>

      {error ? (
        <p className="mt-8 text-sm font-semibold text-red-600">{error}</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 mb-20 lg:mb-28">
          {categoryList.map((jobDetails) => (
            <JobCategoryCard key={jobDetails.id} jobDetails={jobDetails} />
          ))}
        </div>
      )}
    </section>
  );
};

export default JobCategory;
