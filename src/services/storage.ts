import type {
  ApplicationStage,
  Job,
  JobApplication,
  NewJobInput,
  WorkspaceSnapshot,
} from "../types/job";

const LEGACY_APPLIED_KEY = "applied-job";
const APPLICATIONS_KEY = "talenthub:applications";
const SAVED_KEY = "talenthub:saved";
const CUSTOM_JOBS_KEY = "talenthub:custom-jobs";

const VALID_STAGES: ReadonlySet<string> = new Set<ApplicationStage>([
  "Applied",
  "Interviewing",
  "Offer",
  "Rejected",
]);

function safeParse<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function safeSetItem(key: string, value: unknown): boolean {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function isValidApplication(value: unknown): value is JobApplication {
  if (!isPlainObject(value)) return false;
  return (
    typeof value.jobId === "string" &&
    typeof value.applicantName === "string" &&
    typeof value.applicantEmail === "string" &&
    typeof value.appliedAt === "string" &&
    typeof value.stage === "string" &&
    VALID_STAGES.has(value.stage)
  );
}

function isValidJob(value: unknown): value is Job {
  if (!isPlainObject(value)) return false;
  return (
    typeof value.id === "string" &&
    typeof value.jobTitle === "string" &&
    typeof value.companyName === "string" &&
    typeof value.category === "string" &&
    typeof value.jobStatus === "string" &&
    typeof value.jobType === "string" &&
    typeof value.location === "string" &&
    typeof value.salaryMin === "number" &&
    typeof value.salaryMax === "number" &&
    Array.isArray(value.skills)
  );
}

function migrateLegacyApplications(): Record<string, JobApplication> {
  const legacyRaw = localStorage.getItem(LEGACY_APPLIED_KEY);
  const parsed = safeParse<unknown>(legacyRaw);
  if (!isPlainObject(parsed)) return {};

  const migrated: Record<string, JobApplication> = {};
  const now = new Date().toISOString();

  for (const jobId of Object.keys(parsed)) {
    if (parsed[jobId]) {
      migrated[jobId] = {
        jobId,
        applicantName: "Candidate",
        applicantEmail: "imported@talenthub.example",
        appliedAt: now,
        stage: "Applied",
      };
    }
  }

  if (Object.keys(migrated).length > 0) {
    safeSetItem(APPLICATIONS_KEY, migrated);
  }
  try {
    localStorage.removeItem(LEGACY_APPLIED_KEY);
  } catch {
    // Ignore storage removal errors
  }

  return migrated;
}

export function getApplications(): Record<string, JobApplication> {
  try {
    const raw = localStorage.getItem(APPLICATIONS_KEY);
    if (!raw) {
      return migrateLegacyApplications();
    }
    const parsed = safeParse<unknown>(raw);
    if (!isPlainObject(parsed)) return {};

    const result: Record<string, JobApplication> = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (isValidApplication(value)) {
        result[key] = value;
      }
    }
    return result;
  } catch {
    return {};
  }
}

export function saveApplication(application: JobApplication): boolean {
  const current = getApplications();
  if (current[application.jobId]) {
    return false;
  }
  const updated = {
    ...current,
    [application.jobId]: application,
  };
  return safeSetItem(APPLICATIONS_KEY, updated);
}

export function updateApplicationStage(
  jobId: string,
  stage: ApplicationStage
): boolean {
  const current = getApplications();
  const existing = current[jobId];
  if (!existing) return false;

  const updated = {
    ...current,
    [jobId]: { ...existing, stage },
  };
  return safeSetItem(APPLICATIONS_KEY, updated);
}

export function removeApplication(jobId: string): boolean {
  const current = getApplications();
  if (!current[jobId]) return false;

  const updated = { ...current };
  delete updated[jobId];
  return safeSetItem(APPLICATIONS_KEY, updated);
}

export function getSavedJobIds(): string[] {
  try {
    const parsed = safeParse<unknown>(localStorage.getItem(SAVED_KEY));
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === "string");
  } catch {
    return [];
  }
}

export function toggleSavedJob(jobId: string): {
  savedIds: string[];
  isSaved: boolean;
} {
  const current = getSavedJobIds();
  const exists = current.includes(jobId);
  const savedIds = exists
    ? current.filter((id) => id !== jobId)
    : [...current, jobId];
  safeSetItem(SAVED_KEY, savedIds);
  return { savedIds, isSaved: !exists };
}

const ACCENT_PALETTE = [
  "#7C3AED",
  "#2563EB",
  "#059669",
  "#D97706",
  "#DC2626",
  "#0891B2",
  "#4F46E5",
];

function buildInitials(companyName: string): string {
  const words = companyName
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0);
  if (words.length === 0) return "TH";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

function pickAccent(companyName: string): string {
  let hash = 0;
  for (let i = 0; i < companyName.length; i += 1) {
    hash = (hash + companyName.charCodeAt(i)) % ACCENT_PALETTE.length;
  }
  return ACCENT_PALETTE[hash];
}

export function getCustomJobs(): Job[] {
  try {
    const parsed = safeParse<unknown>(localStorage.getItem(CUSTOM_JOBS_KEY));
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidJob);
  } catch {
    return [];
  }
}

export function addCustomJob(input: NewJobInput): Job {
  const id = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const cleanCompany = input.companyName.trim();
  const newJob: Job = {
    id,
    companyName: cleanCompany,
    companyAccent: pickAccent(cleanCompany),
    companyInitials: buildInitials(cleanCompany),
    jobTitle: input.jobTitle.trim(),
    category: input.category,
    jobStatus: input.jobStatus,
    location: input.location.trim(),
    jobType: input.jobType,
    salaryMin: input.salaryMin,
    salaryMax: input.salaryMax,
    salary: `$${input.salaryMin}K - $${input.salaryMax}K`,
    experienceLevel: input.experienceLevel,
    skills:
      input.skills.length > 0 ? input.skills : ["Communication", "Teamwork"],
    postedAt: new Date().toISOString().slice(0, 10),
    companySize: "Growing Team",
    jobDescription: input.jobDescription.trim(),
    jobResponsibility:
      "Collaborate with cross-functional partners, ship high-quality deliverables, communicate clearly, and contribute to continuous product improvement.",
    educationalRequirements:
      input.educationalRequirements?.trim() ||
      "Relevant degree or equivalent hands-on experience.",
    experience:
      input.experience?.trim() || `${input.experienceLevel} experience level.`,
    benefits: [
      "Transparent compensation range",
      "Supportive, modern team culture",
      "Opportunities for career growth",
    ],
    contactInformation: {
      phone: input.contactPhone?.trim() || "Not provided",
      email: input.contactEmail.trim(),
    },
    isCustom: true,
  };

  const current = getCustomJobs();
  safeSetItem(CUSTOM_JOBS_KEY, [newJob, ...current]);
  return newJob;
}

export function removeCustomJob(jobId: string): boolean {
  const current = getCustomJobs();
  const next = current.filter((job) => job.id !== jobId);
  if (next.length === current.length) return false;
  return safeSetItem(CUSTOM_JOBS_KEY, next);
}

export function exportWorkspaceSnapshot(): WorkspaceSnapshot {
  return {
    version: 2,
    exportedAt: new Date().toISOString(),
    applications: getApplications(),
    savedJobIds: getSavedJobIds(),
    customJobs: getCustomJobs(),
  };
}

export function importWorkspaceSnapshot(rawJson: string): {
  ok: boolean;
  error?: string;
  snapshot?: WorkspaceSnapshot;
} {
  const parsed = safeParse<unknown>(rawJson);
  if (!isPlainObject(parsed)) {
    return { ok: false, error: "Invalid JSON file format." };
  }

  const rawApps = isPlainObject(parsed.applications) ? parsed.applications : {};
  const applications: Record<string, JobApplication> = {};
  for (const [key, value] of Object.entries(rawApps)) {
    if (isValidApplication(value)) {
      applications[key] = value;
    }
  }

  const savedJobIds = Array.isArray(parsed.savedJobIds)
    ? parsed.savedJobIds.filter((id): id is string => typeof id === "string")
    : [];

  const customJobs = Array.isArray(parsed.customJobs)
    ? parsed.customJobs.filter(isValidJob)
    : [];

  if (
    !safeSetItem(APPLICATIONS_KEY, applications) ||
    !safeSetItem(SAVED_KEY, savedJobIds) ||
    !safeSetItem(CUSTOM_JOBS_KEY, customJobs)
  ) {
    return {
      ok: false,
      error: "Unable to write imported data to browser storage.",
    };
  }

  const snapshot: WorkspaceSnapshot = {
    version: 2,
    exportedAt:
      typeof parsed.exportedAt === "string"
        ? parsed.exportedAt
        : new Date().toISOString(),
    applications,
    savedJobIds,
    customJobs,
  };

  return { ok: true, snapshot };
}
