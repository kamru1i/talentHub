import { useState } from "react";
import { useLoaderData } from "react-router-dom";
import type { Job, JobCategoryName } from "../types/job";
import { useJobs } from "../hooks/useJobs";
import Banner from "./Banner";
import JobCategory from "./JobCategory";
import FeaturedJobs from "./FeaturedJobs";

const Home = () => {
  const loaderJobs = useLoaderData() as Job[];
  const { mergeJobs } = useJobs();
  const allJobs = mergeJobs(loaderJobs);
  const [selectedCategory, setSelectedCategory] = useState<
    JobCategoryName | "All"
  >("All");

  const handleSelectCategory = (category: JobCategoryName | "All") => {
    setSelectedCategory((prev) => (prev === category ? "All" : category));
    if (category !== "All") {
      const target = document.getElementById("featured-jobs");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <div>
      <Banner jobs={allJobs} />
      <JobCategory
        jobs={allJobs}
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
      />
      <FeaturedJobs
        jobs={allJobs}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />
    </div>
  );
};

export default Home;
