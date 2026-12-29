import type {
  AnalyticsSummary,
  ApplicationStage,
  CategorySummary,
  Job,
  JobApplication,
  JobCategoryName,
  JobFilterState,
  JobStatus,
} from "../types/job";

export const ALL_CATEGORIES: readonly JobCategoryName[] = [
  "Engineering",
  "Creative Design",
  "Marketing & Sales",
  "Account & Finance",
];

export const ALL_STAGES: readonly ApplicationStage[] = [
  "Applied",
  "Interviewing",
  "Offer",
  "Rejected",
];

const WORK_MODE_COLORS: Record<JobStatus, string> = {
  Remote: "#7C3AED",
  Hybrid: "#06B6D4",
  Onsite: "#F59E0B",
};

export function filterAndSortJobs(jobs: Job[], filters: JobFilterState): Job[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  const filtered = jobs.filter((job) => {
    if (filters.category !== "All" && job.category !== filters.category) {
      return false;
    }
    if (filters.jobStatus !== "All" && job.jobStatus !== filters.jobStatus) {
      return false;
    }
    if (filters.jobType !== "All" && job.jobType !== filters.jobType) {
      return false;
    }
    if (normalizedQuery) {
      const searchable = [
        job.jobTitle,
        job.companyName,
        job.location,
        job.category,
        ...job.skills,
      ]
        .join(" ")
        .toLowerCase();
      if (!searchable.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });

  if (filters.sort === "default") {
    return filtered;
  }

  return [...filtered].sort((a, b) => {
    switch (filters.sort) {
      case "salary-desc":
        return b.salaryMax - a.salaryMax || b.salaryMin - a.salaryMin;
      case "salary-asc":
        return a.salaryMin - b.salaryMin || a.salaryMax - b.salaryMax;
      case "newest":
        return b.postedAt.localeCompare(a.postedAt);
      default:
        return 0;
    }
  });
}

export function getCategoryCounts(jobs: Job[]): CategorySummary[] {
  return ALL_CATEGORIES.map((category) => {
    const matching = jobs.filter((job) => job.category === category);
    if (matching.length === 0) {
      return { category, count: 0, avgMin: 0, avgMax: 0 };
    }
    const sumMin = matching.reduce((acc, job) => acc + job.salaryMin, 0);
    const sumMax = matching.reduce((acc, job) => acc + job.salaryMax, 0);
    return {
      category,
      count: matching.length,
      avgMin: Math.round(sumMin / matching.length),
      avgMax: Math.round(sumMax / matching.length),
    };
  });
}

export function computeAnalytics(
  jobs: Job[],
  applications: Record<string, JobApplication>,
  savedJobIds: string[]
): AnalyticsSummary {
  const totalRoles = jobs.length;
  const avgMinSalary =
    totalRoles > 0
      ? Math.round(jobs.reduce((acc, j) => acc + j.salaryMin, 0) / totalRoles)
      : 0;
  const avgMaxSalary =
    totalRoles > 0
      ? Math.round(jobs.reduce((acc, j) => acc + j.salaryMax, 0) / totalRoles)
      : 0;

  const remoteHybridCount = jobs.filter(
    (j) => j.jobStatus === "Remote" || j.jobStatus === "Hybrid"
  ).length;
  const remoteHybridPercent =
    totalRoles > 0 ? Math.round((remoteHybridCount / totalRoles) * 100) : 0;

  const validJobIds = new Set(jobs.map((j) => j.id));
  const activeApps = Object.values(applications).filter((app) =>
    validJobIds.has(app.jobId)
  );
  const appliedCount = activeApps.length;
  const savedCount = savedJobIds.filter((id) => validJobIds.has(id)).length;

  const categorySummaries = getCategoryCounts(jobs);

  const salaryByCategory = categorySummaries.map((item) => ({
    category: item.category,
    avgMin: item.avgMin,
    avgMax: item.avgMax,
    count: item.count,
  }));

  const workModes: JobStatus[] = ["Remote", "Hybrid", "Onsite"];
  const workModeDistribution = workModes.map((mode) => ({
    name: mode,
    value: jobs.filter((j) => j.jobStatus === mode).length,
    color: WORK_MODE_COLORS[mode],
  }));

  const appliedJobIdSet = new Set(activeApps.map((app) => app.jobId));
  const categoryOverview = ALL_CATEGORIES.map((category) => {
    const categoryJobs = jobs.filter((j) => j.category === category);
    return {
      category,
      openRoles: categoryJobs.length,
      appliedRoles: categoryJobs.filter((j) => appliedJobIdSet.has(j.id))
        .length,
    };
  });

  const pipelineBreakdown = ALL_STAGES.map((stage) => ({
    stage,
    count: activeApps.filter((app) => app.stage === stage).length,
  }));

  return {
    totalRoles,
    avgMinSalary,
    avgMaxSalary,
    remoteHybridPercent,
    appliedCount,
    savedCount,
    salaryByCategory,
    workModeDistribution,
    categoryOverview,
    pipelineBreakdown,
  };
}
