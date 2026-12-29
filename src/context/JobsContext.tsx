import { useCallback, useState, type ReactNode } from "react";
import toast from "react-hot-toast";
import type {
  ApplicationStage,
  Job,
  JobApplication,
  NewJobInput,
} from "../types/job";
import {
  addCustomJob,
  exportWorkspaceSnapshot,
  getApplications,
  getCustomJobs,
  getSavedJobIds,
  importWorkspaceSnapshot,
  removeApplication,
  removeCustomJob,
  saveApplication,
  toggleSavedJob,
  updateApplicationStage,
} from "../services/storage";
import { JobsContext } from "./JobsContextValue";

export function JobsProvider({ children }: { children: ReactNode }) {
  const [customJobs, setCustomJobs] = useState<Job[]>(() => getCustomJobs());
  const [applications, setApplications] = useState<
    Record<string, JobApplication>
  >(() => getApplications());
  const [savedJobIds, setSavedJobIds] = useState<string[]>(() =>
    getSavedJobIds()
  );
  const [postModalOpen, setPostModalOpen] = useState(false);

  const mergeJobs = useCallback(
    (baseJobs: Job[]): Job[] => {
      return [...customJobs, ...baseJobs];
    },
    [customJobs]
  );

  const applyToJob = useCallback(
    (input: Omit<JobApplication, "appliedAt" | "stage">): boolean => {
      if (applications[input.jobId]) {
        toast.error("You have already applied to this role.");
        return false;
      }

      const fullApplication: JobApplication = {
        ...input,
        appliedAt: new Date().toISOString(),
        stage: "Applied",
      };

      const saved = saveApplication(fullApplication);
      if (!saved) {
        toast.error("Unable to save application. Storage may be unavailable.");
        return false;
      }

      setApplications((prev) => ({
        ...prev,
        [fullApplication.jobId]: fullApplication,
      }));
      toast.success("Application submitted successfully!");
      return true;
    },
    [applications]
  );

  const updateStage = useCallback((jobId: string, stage: ApplicationStage) => {
    if (!updateApplicationStage(jobId, stage)) return;
    setApplications((prev) => {
      const existing = prev[jobId];
      if (!existing) return prev;
      return {
        ...prev,
        [jobId]: { ...existing, stage },
      };
    });
    toast.success(`Stage updated to ${stage}`);
  }, []);

  const withdrawApplication = useCallback((jobId: string) => {
    if (!removeApplication(jobId)) return;
    setApplications((prev) => {
      const next = { ...prev };
      delete next[jobId];
      return next;
    });
    toast.success("Application withdrawn");
  }, []);

  const toggleSave = useCallback((jobId: string) => {
    const { savedIds, isSaved } = toggleSavedJob(jobId);
    setSavedJobIds(savedIds);
    toast.success(isSaved ? "Saved to your bookmarks" : "Removed from saved");
  }, []);

  const postJob = useCallback((input: NewJobInput): Job => {
    const newJob = addCustomJob(input);
    setCustomJobs((prev) => [newJob, ...prev]);
    toast.success("Job posted live to your board!");
    return newJob;
  }, []);

  const deleteCustomJob = useCallback((jobId: string) => {
    if (!removeCustomJob(jobId)) return;
    setCustomJobs((prev) => prev.filter((job) => job.id !== jobId));
    setSavedJobIds((prev) => prev.filter((id) => id !== jobId));
    removeApplication(jobId);
    setApplications((prev) => {
      if (!prev[jobId]) return prev;
      const next = { ...prev };
      delete next[jobId];
      return next;
    });
    toast.success("Posted job deleted");
  }, []);

  const exportSnapshot = useCallback((): string => {
    return JSON.stringify(exportWorkspaceSnapshot(), null, 2);
  }, []);

  const importSnapshot = useCallback((rawJson: string): boolean => {
    const result = importWorkspaceSnapshot(rawJson);
    if (!result.ok || !result.snapshot) {
      toast.error(result.error || "Failed to import workspace JSON.");
      return false;
    }
    setApplications(result.snapshot.applications);
    setSavedJobIds(result.snapshot.savedJobIds);
    setCustomJobs(result.snapshot.customJobs);
    toast.success("Workspace backup imported!");
    return true;
  }, []);

  const openPostModal = useCallback(() => setPostModalOpen(true), []);
  const closePostModal = useCallback(() => setPostModalOpen(false), []);

  return (
    <JobsContext.Provider
      value={{
        customJobs,
        applications,
        savedJobIds,
        postModalOpen,
        mergeJobs,
        applyToJob,
        updateStage,
        withdrawApplication,
        toggleSave,
        postJob,
        deleteCustomJob,
        exportSnapshot,
        importSnapshot,
        openPostModal,
        closePostModal,
      }}
    >
      {children}
    </JobsContext.Provider>
  );
}
