import { createContext } from "react";
import type {
  ApplicationStage,
  Job,
  JobApplication,
  NewJobInput,
} from "../types/job";

export interface JobsContextValue {
  customJobs: Job[];
  applications: Record<string, JobApplication>;
  savedJobIds: string[];
  postModalOpen: boolean;
  mergeJobs: (baseJobs: Job[]) => Job[];
  applyToJob: (
    application: Omit<JobApplication, "appliedAt" | "stage">
  ) => boolean;
  updateStage: (jobId: string, stage: ApplicationStage) => void;
  withdrawApplication: (jobId: string) => void;
  toggleSave: (jobId: string) => void;
  postJob: (input: NewJobInput) => Job;
  deleteCustomJob: (jobId: string) => void;
  exportSnapshot: () => string;
  importSnapshot: (rawJson: string) => boolean;
  openPostModal: () => void;
  closePostModal: () => void;
}

export const JobsContext = createContext<JobsContextValue | null>(null);
