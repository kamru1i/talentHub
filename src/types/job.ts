export type JobStatus = "Remote" | "Onsite" | "Hybrid";

export type JobType = "Full Time" | "Part Time" | "Contract";

export type JobCategoryName =
  "Engineering" | "Creative Design" | "Marketing & Sales" | "Account & Finance";

export type ApplicationStage =
  "Applied" | "Interviewing" | "Offer" | "Rejected";

export type ExperienceLevel = "Entry" | "Mid-Level" | "Senior" | "Lead";

export type JobSortOption = "default" | "salary-desc" | "salary-asc" | "newest";

export interface ContactInformation {
  phone: string;
  email: string;
}

export interface Job {
  id: string;
  companyName: string;
  companyAccent: string;
  companyInitials: string;
  jobTitle: string;
  category: JobCategoryName;
  jobStatus: JobStatus;
  location: string;
  jobType: JobType;
  salaryMin: number;
  salaryMax: number;
  salary: string;
  experienceLevel: ExperienceLevel;
  skills: string[];
  postedAt: string;
  companySize: string;
  jobDescription: string;
  jobResponsibility: string;
  educationalRequirements: string;
  experience: string;
  benefits: string[];
  contactInformation: ContactInformation;
  isCustom?: boolean;
}

export interface NewJobInput {
  jobTitle: string;
  companyName: string;
  category: JobCategoryName;
  jobStatus: JobStatus;
  jobType: JobType;
  location: string;
  salaryMin: number;
  salaryMax: number;
  experienceLevel: ExperienceLevel;
  skills: string[];
  jobDescription: string;
  contactEmail: string;
  contactPhone?: string;
  educationalRequirements?: string;
  experience?: string;
}

export interface JobApplication {
  jobId: string;
  applicantName: string;
  applicantEmail: string;
  portfolioUrl?: string;
  resumeFileName?: string;
  coverNote?: string;
  appliedAt: string;
  stage: ApplicationStage;
}

export interface JobFilterState {
  query: string;
  category: JobCategoryName | "All";
  jobStatus: JobStatus | "All";
  jobType: JobType | "All";
  sort: JobSortOption;
}

export interface CategorySummary {
  category: JobCategoryName;
  count: number;
  avgMin: number;
  avgMax: number;
}

export interface AnalyticsSummary {
  totalRoles: number;
  avgMinSalary: number;
  avgMaxSalary: number;
  remoteHybridPercent: number;
  appliedCount: number;
  savedCount: number;
  salaryByCategory: {
    category: string;
    avgMin: number;
    avgMax: number;
    count: number;
  }[];
  workModeDistribution: {
    name: JobStatus;
    value: number;
    color: string;
  }[];
  categoryOverview: {
    category: string;
    openRoles: number;
    appliedRoles: number;
  }[];
  pipelineBreakdown: {
    stage: ApplicationStage;
    count: number;
  }[];
}

export interface WorkspaceSnapshot {
  version: number;
  exportedAt: string;
  applications: Record<string, JobApplication>;
  savedJobIds: string[];
  customJobs: Job[];
}
