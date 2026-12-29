import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { XMarkIcon } from "@heroicons/react/24/outline";
import type {
  ExperienceLevel,
  JobCategoryName,
  JobStatus,
  JobType,
} from "../types/job";
import { ALL_CATEGORIES } from "../services/jobsFilter";
import { useJobs } from "../hooks/useJobs";

const WORK_MODES: readonly JobStatus[] = ["Remote", "Hybrid", "Onsite"];
const JOB_TYPES: readonly JobType[] = ["Full Time", "Part Time", "Contract"];
const EXPERIENCE_LEVELS: readonly ExperienceLevel[] = [
  "Entry",
  "Mid-Level",
  "Senior",
  "Lead",
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PostJobModal = () => {
  const { postModalOpen, closePostModal, postJob } = useJobs();
  const navigate = useNavigate();

  const [jobTitle, setJobTitle] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [category, setCategory] = useState<JobCategoryName>("Engineering");
  const [jobStatus, setJobStatus] = useState<JobStatus>("Remote");
  const [jobType, setJobType] = useState<JobType>("Full Time");
  const [location, setLocation] = useState("");
  const [salaryMin, setSalaryMin] = useState("80");
  const [salaryMax, setSalaryMax] = useState("120");
  const [experienceLevel, setExperienceLevel] =
    useState<ExperienceLevel>("Mid-Level");
  const [skillsInput, setSkillsInput] = useState("React, TypeScript, Tailwind");
  const [jobDescription, setJobDescription] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!postModalOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closePostModal();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [postModalOpen, closePostModal]);

  if (!postModalOpen) return null;

  const resetForm = () => {
    setJobTitle("");
    setCompanyName("");
    setCategory("Engineering");
    setJobStatus("Remote");
    setJobType("Full Time");
    setLocation("");
    setSalaryMin("80");
    setSalaryMax("120");
    setExperienceLevel("Mid-Level");
    setSkillsInput("React, TypeScript, Tailwind");
    setJobDescription("");
    setContactEmail("");
    setError(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const minVal = Number(salaryMin);
    const maxVal = Number(salaryMax);

    if (!jobTitle.trim() || !companyName.trim() || !location.trim()) {
      setError("Please fill in job title, company name, and location.");
      return;
    }
    if (!Number.isFinite(minVal) || !Number.isFinite(maxVal) || minVal <= 0) {
      setError("Please enter valid positive salary figures (in $K).");
      return;
    }
    if (maxVal < minVal) {
      setError("Maximum salary must be greater than or equal to minimum.");
      return;
    }
    if (!jobDescription.trim()) {
      setError("Please provide a short job description.");
      return;
    }
    if (!EMAIL_PATTERN.test(contactEmail.trim())) {
      setError("Please provide a valid contact email address.");
      return;
    }

    const skills = skillsInput
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const created = postJob({
      jobTitle,
      companyName,
      category,
      jobStatus,
      jobType,
      location,
      salaryMin: Math.round(minVal),
      salaryMax: Math.round(maxVal),
      experienceLevel,
      skills,
      jobDescription,
      contactEmail,
    });

    resetForm();
    closePostModal();
    navigate(`/viewDetails/${created.id}`);
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500";
  const labelClass =
    "block text-sm font-bold text-gray-800 dark:text-slate-200 mb-1";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
      onClick={closePostModal}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="post-job-modal-title"
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h2
              id="post-job-modal-title"
              className="font-extrabold text-2xl text-gray-900 dark:text-white"
            >
              Post a New Role
            </h2>
            <p className="text-sm text-gray-600 dark:text-slate-400 mt-1">
              Publish a job listing locally — it appears immediately across
              search and analytics.
            </p>
          </div>
          <button
            type="button"
            onClick={closePostModal}
            aria-label="Close post job modal"
            className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
          >
            <XMarkIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-4 rounded-lg bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 px-4 py-3 text-sm font-medium text-red-700 dark:text-red-300"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="post-job-title" className={labelClass}>
                Job Title <span className="text-red-500">*</span>
              </label>
              <input
                id="post-job-title"
                type="text"
                required
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="Frontend Engineer"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="post-company" className={labelClass}>
                Company Name <span className="text-red-500">*</span>
              </label>
              <input
                id="post-company"
                type="text"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Linear"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="post-category" className={labelClass}>
                Category
              </label>
              <select
                id="post-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as JobCategoryName)}
                className={inputClass}
              >
                {ALL_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="post-work-mode" className={labelClass}>
                Work Mode
              </label>
              <select
                id="post-work-mode"
                value={jobStatus}
                onChange={(e) => setJobStatus(e.target.value as JobStatus)}
                className={inputClass}
              >
                {WORK_MODES.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="post-job-type" className={labelClass}>
                Job Type
              </label>
              <select
                id="post-job-type"
                value={jobType}
                onChange={(e) => setJobType(e.target.value as JobType)}
                className={inputClass}
              >
                {JOB_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="post-location" className={labelClass}>
                Location <span className="text-red-500">*</span>
              </label>
              <input
                id="post-location"
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Dhaka, Bangladesh"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="post-salary-min" className={labelClass}>
                Min ($K)
              </label>
              <input
                id="post-salary-min"
                type="number"
                min={1}
                required
                value={salaryMin}
                onChange={(e) => setSalaryMin(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="post-salary-max" className={labelClass}>
                Max ($K)
              </label>
              <input
                id="post-salary-max"
                type="number"
                min={1}
                required
                value={salaryMax}
                onChange={(e) => setSalaryMax(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="post-experience" className={labelClass}>
                Experience Level
              </label>
              <select
                id="post-experience"
                value={experienceLevel}
                onChange={(e) =>
                  setExperienceLevel(e.target.value as ExperienceLevel)
                }
                className={inputClass}
              >
                {EXPERIENCE_LEVELS.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="post-email" className={labelClass}>
                Contact Email <span className="text-red-500">*</span>
              </label>
              <input
                id="post-email"
                type="email"
                required
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="hiring@company.example"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="post-skills" className={labelClass}>
              Skills (comma-separated)
            </label>
            <input
              id="post-skills"
              type="text"
              value={skillsInput}
              onChange={(e) => setSkillsInput(e.target.value)}
              placeholder="React, TypeScript, Node.js"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="post-description" className={labelClass}>
              Job Description <span className="text-red-500">*</span>
            </label>
            <textarea
              id="post-description"
              rows={3}
              required
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Describe the role, team, and key outcomes..."
              className={`${inputClass} resize-none`}
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={closePostModal}
              className="px-5 py-2.5 rounded-lg text-sm font-bold text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg text-sm font-bold text-white bg-purple-600 hover:bg-purple-700 transition-colors shadow-xs"
            >
              Publish Job
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostJobModal;
