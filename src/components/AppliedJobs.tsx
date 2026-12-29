import { useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import { Link, useLoaderData } from "react-router-dom";
import {
  ArrowDownTrayIcon,
  ArrowUpTrayIcon,
} from "@heroicons/react/24/outline";
import { ChevronDownIcon } from "@heroicons/react/24/solid";
import toast from "react-hot-toast";
import type { ApplicationStage, Job, JobStatus } from "../types/job";
import { ALL_STAGES } from "../services/jobsFilter";
import { useJobs } from "../hooks/useJobs";
import AppliedJobsCard from "./AppliedJobsCard";
import CompanyBadge from "./CompanyBadge";

const WORK_MODE_OPTIONS: readonly (JobStatus | "All")[] = [
  "All",
  "Remote",
  "Hybrid",
  "Onsite",
];

type TabKey = "applied" | "saved";

const AppliedJobs = () => {
  const loaderJobs = useLoaderData() as Job[];
  const {
    mergeJobs,
    applications,
    savedJobIds,
    updateStage,
    withdrawApplication,
    toggleSave,
    exportSnapshot,
    importSnapshot,
  } = useJobs();

  const allJobs = useMemo(() => mergeJobs(loaderJobs), [mergeJobs, loaderJobs]);

  const [activeTab, setActiveTab] = useState<TabKey>("applied");
  const [stageFilter, setStageFilter] = useState<ApplicationStage | "All">(
    "All"
  );
  const [workModeFilter, setWorkModeFilter] = useState<JobStatus | "All">(
    "All"
  );
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!dropdownOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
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

  const appliedEntries = useMemo(() => {
    return allJobs
      .filter((job) => Boolean(applications[job.id]))
      .map((job) => ({ job, application: applications[job.id] }));
  }, [allJobs, applications]);

  const filteredApplied = useMemo(() => {
    return appliedEntries.filter(({ job, application }) => {
      if (stageFilter !== "All" && application.stage !== stageFilter) {
        return false;
      }
      if (workModeFilter !== "All" && job.jobStatus !== workModeFilter) {
        return false;
      }
      return true;
    });
  }, [appliedEntries, stageFilter, workModeFilter]);

  const savedJobs = useMemo(() => {
    return allJobs.filter((job) => savedJobIds.includes(job.id));
  }, [allJobs, savedJobIds]);

  const handleExport = () => {
    const json = exportSnapshot();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `talenthub-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Workspace backup exported");
  };

  const handleImportFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      importSnapshot(text);
    } catch {
      toast.error("Could not read selected file.");
    } finally {
      event.target.value = "";
    }
  };

  return (
    <section className="mb-20 lg:mb-28">
      <div className="bg-purple-50 dark:bg-slate-900 border-b border-purple-100 dark:border-slate-800 py-14 lg:py-18 px-6 text-center">
        <h1 className="font-extrabold text-3xl sm:text-4xl text-gray-900 dark:text-white mb-2">
          Application Tracker
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-slate-400">
          Track hiring stages, manage bookmarked roles, and back up your
          progress anytime.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mt-10">
        {/* Tabs + Export/Import */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 dark:border-slate-800 pb-4 mb-8">
          <div role="tablist" aria-label="Tracker tabs" className="flex gap-2">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "applied"}
              onClick={() => setActiveTab("applied")}
              className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-colors ${
                activeTab === "applied"
                  ? "bg-purple-600 text-white"
                  : "bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-700"
              }`}
            >
              Applied ({appliedEntries.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "saved"}
              onClick={() => setActiveTab("saved")}
              className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-colors ${
                activeTab === "saved"
                  ? "bg-purple-600 text-white"
                  : "bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-slate-300 hover:bg-gray-200 dark:hover:bg-slate-700"
              }`}
            >
              Saved ({savedJobs.length})
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-gray-700 dark:text-slate-200 hover:border-purple-400 transition-colors"
            >
              <ArrowDownTrayIcon className="h-4 w-4" aria-hidden="true" />
              Export JSON
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-gray-700 dark:text-slate-200 hover:border-purple-400 transition-colors"
            >
              <ArrowUpTrayIcon className="h-4 w-4" aria-hidden="true" />
              Import JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              className="sr-only"
            />
          </div>
        </div>

        {activeTab === "applied" ? (
          <>
            {appliedEntries.length > 0 && (
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div className="flex flex-wrap gap-2">
                  {(["All", ...ALL_STAGES] as const).map((stage) => {
                    const count =
                      stage === "All"
                        ? appliedEntries.length
                        : appliedEntries.filter(
                            (e) => e.application.stage === stage
                          ).length;
                    const active = stageFilter === stage;
                    return (
                      <button
                        key={stage}
                        type="button"
                        onClick={() => setStageFilter(stage)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                          active
                            ? "bg-purple-600 text-white border-purple-600"
                            : "bg-white dark:bg-slate-900 text-gray-700 dark:text-slate-300 border-gray-200 dark:border-slate-700 hover:border-purple-400"
                        }`}
                      >
                        {stage} ({count})
                      </button>
                    );
                  })}
                </div>

                <div
                  className="relative self-start md:self-auto"
                  ref={dropdownRef}
                >
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    aria-haspopup="listbox"
                    aria-expanded={dropdownOpen}
                    className="py-2.5 px-4 bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 border border-gray-200 dark:border-slate-700 rounded-lg font-semibold text-sm text-gray-800 dark:text-slate-200 inline-flex gap-2 items-center transition-colors"
                  >
                    <span>Work Mode: {workModeFilter}</span>
                    <ChevronDownIcon
                      className={`h-4 w-4 transition-transform ${
                        dropdownOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {dropdownOpen && (
                    <ul
                      role="listbox"
                      aria-label="Filter applied jobs by work mode"
                      className="absolute right-0 mt-2 w-44 rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg py-1.5 z-20"
                    >
                      {WORK_MODE_OPTIONS.map((option) => (
                        <li
                          key={option}
                          role="option"
                          aria-selected={workModeFilter === option}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setWorkModeFilter(option);
                              setDropdownOpen(false);
                            }}
                            className={`w-full text-left px-4 py-2 text-sm font-semibold transition-colors ${
                              workModeFilter === option
                                ? "bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300"
                                : "text-gray-700 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800"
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

            {appliedEntries.length === 0 ? (
              <div className="border border-dashed border-gray-300 dark:border-slate-700 rounded-2xl p-10 sm:p-16 text-center bg-gray-50/60 dark:bg-slate-900/40">
                <h2 className="font-extrabold text-2xl text-gray-900 dark:text-white mb-2">
                  No Applications Yet
                </h2>
                <p className="text-gray-600 dark:text-slate-400 mb-6 max-w-md mx-auto">
                  You haven&apos;t applied to any roles yet. Explore featured
                  jobs and submit your first application to track your progress.
                </p>
                <Link
                  to="/#featured-jobs"
                  className="inline-flex items-center justify-center font-bold text-sm text-white bg-purple-600 hover:bg-purple-700 py-3 px-6 rounded-lg transition-colors"
                >
                  Explore Featured Jobs
                </Link>
              </div>
            ) : filteredApplied.length === 0 ? (
              <div className="border border-dashed border-gray-300 dark:border-slate-700 rounded-2xl p-10 sm:p-16 text-center bg-gray-50/60 dark:bg-slate-900/40">
                <h2 className="font-extrabold text-xl text-gray-900 dark:text-white mb-2">
                  No matching applications
                </h2>
                <p className="text-gray-600 dark:text-slate-400 mb-6">
                  Adjust your stage or work mode filter to view more
                  applications.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStageFilter("All");
                    setWorkModeFilter("All");
                  }}
                  className="inline-flex items-center justify-center font-bold text-sm text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-950/60 hover:bg-purple-200 dark:hover:bg-purple-900/70 py-2.5 px-5 rounded-lg transition-colors"
                >
                  Show All Applications
                </button>
              </div>
            ) : (
              <div>
                {filteredApplied.map(({ job, application }) => (
                  <AppliedJobsCard
                    key={job.id}
                    job={job}
                    application={application}
                    onStageChange={updateStage}
                    onWithdraw={withdrawApplication}
                  />
                ))}
              </div>
            )}
          </>
        ) : savedJobs.length === 0 ? (
          <div className="border border-dashed border-gray-300 dark:border-slate-700 rounded-2xl p-10 sm:p-16 text-center bg-gray-50/60 dark:bg-slate-900/40">
            <h2 className="font-extrabold text-2xl text-gray-900 dark:text-white mb-2">
              No Saved Roles
            </h2>
            <p className="text-gray-600 dark:text-slate-400 mb-6 max-w-md mx-auto">
              Bookmark interesting roles from the job board to compare and apply
              later.
            </p>
            <Link
              to="/#featured-jobs"
              className="inline-flex items-center justify-center font-bold text-sm text-white bg-purple-600 hover:bg-purple-700 py-3 px-6 rounded-lg transition-colors"
            >
              Browse Roles
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {savedJobs.map((job) => (
              <article
                key={job.id}
                className="rounded-2xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col gap-4 shadow-xs"
              >
                <div className="flex items-start gap-3.5">
                  <CompanyBadge
                    initials={job.companyInitials}
                    accent={job.companyAccent}
                    companyName={job.companyName}
                  />
                  <div className="min-w-0">
                    <h2 className="font-extrabold text-lg text-gray-900 dark:text-white truncate">
                      {job.jobTitle}
                    </h2>
                    <p className="text-sm text-gray-500 dark:text-slate-400">
                      {job.companyName} · {job.location}
                    </p>
                    <p className="text-sm font-bold text-purple-600 dark:text-purple-400 mt-1">
                      {job.salary} / yr
                    </p>
                  </div>
                </div>

                <div className="mt-auto flex items-center gap-2.5 pt-3 border-t border-gray-100 dark:border-slate-800">
                  <Link
                    to={`/viewDetails/${job.id}`}
                    className="flex-1 inline-flex items-center justify-center font-bold text-sm text-white bg-purple-600 hover:bg-purple-700 py-2.5 px-4 rounded-lg transition-colors"
                  >
                    View &amp; Apply
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleSave(job.id)}
                    className="inline-flex items-center justify-center font-bold text-sm text-gray-700 dark:text-slate-300 border border-gray-300 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-800 py-2.5 px-4 rounded-lg transition-colors"
                  >
                    Unsave
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AppliedJobs;
