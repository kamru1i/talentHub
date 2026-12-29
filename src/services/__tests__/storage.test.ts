import { describe, expect, it } from "vitest";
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
} from "../storage";

describe("storage service", () => {
  it("saves, updates stage, prevents duplicates, and removes applications", () => {
    const app = {
      jobId: "1",
      applicantName: "Kamrul Islam",
      applicantEmail: "kamrul@example.com",
      appliedAt: "2026-12-29T00:00:00.000Z",
      stage: "Applied" as const,
    };

    expect(saveApplication(app)).toBe(true);
    expect(saveApplication(app)).toBe(false);
    expect(getApplications()["1"]?.stage).toBe("Applied");

    expect(updateApplicationStage("1", "Offer")).toBe(true);
    expect(getApplications()["1"]?.stage).toBe("Offer");

    expect(removeApplication("1")).toBe(true);
    expect(getApplications()["1"]).toBeUndefined();
  });

  it("migrates legacy applied-job entries automatically", () => {
    localStorage.setItem("applied-job", JSON.stringify({ "2": 1, "4": 1 }));
    const migrated = getApplications();
    expect(Object.keys(migrated).sort()).toEqual(["2", "4"]);
    expect(migrated["2"].stage).toBe("Applied");
    expect(localStorage.getItem("applied-job")).toBeNull();
  });

  it("recovers safely from corrupted JSON in storage", () => {
    localStorage.setItem("talenthub:applications", "{not-valid-json");
    localStorage.setItem("talenthub:saved", "bad");
    localStorage.setItem("talenthub:custom-jobs", "123");

    expect(getApplications()).toEqual({});
    expect(getSavedJobIds()).toEqual([]);
    expect(getCustomJobs()).toEqual([]);
  });

  it("toggles saved jobs and manages custom job CRUD", () => {
    expect(toggleSavedJob("1")).toEqual({ savedIds: ["1"], isSaved: true });
    expect(toggleSavedJob("1")).toEqual({ savedIds: [], isSaved: false });

    const created = addCustomJob({
      jobTitle: "Frontend Lead",
      companyName: "Linear",
      category: "Engineering",
      jobStatus: "Remote",
      jobType: "Full Time",
      location: "Remote",
      salaryMin: 140,
      salaryMax: 180,
      experienceLevel: "Lead",
      skills: ["React", "TypeScript"],
      jobDescription: "Lead frontend craftsmanship.",
      contactEmail: "lead@linear.example",
    });

    expect(created.isCustom).toBe(true);
    expect(getCustomJobs()).toHaveLength(1);
    expect(removeCustomJob(created.id)).toBe(true);
    expect(getCustomJobs()).toHaveLength(0);
  });

  it("exports and imports workspace snapshots cleanly", () => {
    saveApplication({
      jobId: "1",
      applicantName: "Test",
      applicantEmail: "test@example.com",
      appliedAt: "2026-12-29T00:00:00.000Z",
      stage: "Interviewing",
    });
    toggleSavedJob("2");

    const exported = JSON.stringify(exportWorkspaceSnapshot());
    localStorage.clear();

    const imported = importWorkspaceSnapshot(exported);
    expect(imported.ok).toBe(true);
    expect(getApplications()["1"]?.stage).toBe("Interviewing");
    expect(getSavedJobIds()).toEqual(["2"]);

    expect(importWorkspaceSnapshot("invalid-json").ok).toBe(false);
  });
});
