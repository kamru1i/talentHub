import { useMemo } from "react";
import type { Job, JobCategoryName } from "../types/job";
import { getCategoryCounts } from "../services/jobsFilter";
import JobCategoryCard from "./JobCategoryCard";

interface JobCategoryProps {
  jobs: Job[];
  selectedCategory: JobCategoryName | "All";
  onSelectCategory: (category: JobCategoryName | "All") => void;
}

const JobCategory = ({
  jobs,
  selectedCategory,
  onSelectCategory,
}: JobCategoryProps) => {
  const categories = useMemo(() => getCategoryCounts(jobs), [jobs]);

  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mt-20 lg:mt-24 text-center">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 text-left">
        <div>
          <h2 className="font-extrabold text-3xl sm:text-4xl text-gray-900 dark:text-white mb-2">
            Browse by Category
          </h2>
          <p className="font-medium text-base text-gray-600 dark:text-slate-400">
            Click any category card to filter the open roles below.
          </p>
        </div>
        {selectedCategory !== "All" && (
          <button
            type="button"
            onClick={() => onSelectCategory("All")}
            className="self-start sm:self-auto text-sm font-bold text-purple-600 dark:text-purple-400 hover:underline"
          >
            Clear category filter
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20 lg:mb-24">
        {categories.map((summary) => (
          <JobCategoryCard
            key={summary.category}
            summary={summary}
            isSelected={selectedCategory === summary.category}
            onSelect={onSelectCategory}
          />
        ))}
      </div>
    </section>
  );
};

export default JobCategory;
