import { describe, expect, it } from "vitest";
import type { Job, JobApplication } from "../../types/job";
import {
  computeAnalytics,
  filterAndSortJobs,
  getCategoryCounts,
} from "../jobsFilter";

const sampleJobs: Job[] = [
  {
    id: "1",
    companyName: "Alpha Tech",
    companyAccent: "#7C3AED",
    companyInitials: "AT",
    jobTitle: "Senior React Engineer",
    category: "Engineering",
    jobStatus: "Remote",
    location: "Dhaka, Bangladesh",
    jobType: "Full Time",
    salaryMin: 120,
    salaryMax: 160,
    salary: "$120K - $160K",
    experienceLevel: "Senior",
    skills: ["React", "TypeScript"],
    postedAt: "2026-12-20",
    companySize: "500+",
    jobDescription: "Build web apps.",
    jobResponsibility: "Ship features.",
    educationalRequirements: "BSc in CS.",
    experience: "4+ years",
    benefits: ["Remote stipend"],
    contactInformation: { phone: "123", email: "hr@alpha.example" },
  },
  {
    id: "2",
    companyName: "Pixel Studio",
    companyAccent: "#EC4899",
    companyInitials: "PS",
    jobTitle: "Product Designer",
    category: "Creative Design",
    jobStatus: "Hybrid",
    location: "London, UK",
    jobType: "Part Time",
    salaryMin: 70,
    salaryMax: 95,
    salary: "$70K - $95K",
    experienceLevel: "Mid-Level",
    skills: ["Figma", "Prototyping"],
    postedAt: "2026-12-25",
    companySize: "100+",
    jobDescription: "Design products.",
    jobResponsibility: "Create mocks.",
    educationalRequirements: "Design degree.",
    experience: "2+ years",
    benefits: ["Flexible hours"],
    contactInformation: { phone: "456", email: "design@pixel.example" },
  },
  {
    id: "3",
    companyName: "Ledger Corp",
    companyAccent: "#059669",
    companyInitials: "LC",
    jobTitle: "Finance Analyst",
    category: "Account & Finance",
    jobStatus: "Onsite",
    location: "Austin, USA",
    jobType: "Contract",
    salaryMin: 90,
    salaryMax: 110,
    salary: "$90K - $110K",
    experienceLevel: "Mid-Level",
    skills: ["Excel", "SQL"],
    postedAt: "2026-12-10",
    companySize: "1000+",
    jobDescription: "Analyze finances.",
    jobResponsibility: "Build forecasts.",
    educationalRequirements: "Finance degree.",
    experience: "3+ years",
    benefits: ["Bonus"],
    contactInformation: { phone: "789", email: "fin@ledger.example" },
  },
];

describe("jobsFilter", () => {
  it("filters by query across title, company, and skills", () => {
    expect(
      filterAndSortJobs(sampleJobs, {
        query: "typescript",
        category: "All",
        jobStatus: "All",
        jobType: "All",
        sort: "default",
      }).map((j) => j.id)
    ).toEqual(["1"]);

    expect(
      filterAndSortJobs(sampleJobs, {
        query: "pixel",
        category: "All",
        jobStatus: "All",
        jobType: "All",
        sort: "default",
      }).map((j) => j.id)
    ).toEqual(["2"]);
  });

  it("filters by category, work mode, and job type", () => {
    expect(
      filterAndSortJobs(sampleJobs, {
        query: "",
        category: "Creative Design",
        jobStatus: "Hybrid",
        jobType: "Part Time",
        sort: "default",
      }).map((j) => j.id)
    ).toEqual(["2"]);
  });

  it("sorts by salary descending, ascending, and newest posted date", () => {
    expect(
      filterAndSortJobs(sampleJobs, {
        query: "",
        category: "All",
        jobStatus: "All",
        jobType: "All",
        sort: "salary-desc",
      }).map((j) => j.id)
    ).toEqual(["1", "3", "2"]);

    expect(
      filterAndSortJobs(sampleJobs, {
        query: "",
        category: "All",
        jobStatus: "All",
        jobType: "All",
        sort: "salary-asc",
      }).map((j) => j.id)
    ).toEqual(["2", "3", "1"]);

    expect(
      filterAndSortJobs(sampleJobs, {
        query: "",
        category: "All",
        jobStatus: "All",
        jobType: "All",
        sort: "newest",
      }).map((j) => j.id)
    ).toEqual(["2", "1", "3"]);
  });

  it("computes category counts and average salaries", () => {
    const counts = getCategoryCounts(sampleJobs);
    const eng = counts.find((c) => c.category === "Engineering");
    const mkt = counts.find((c) => c.category === "Marketing & Sales");
    expect(eng).toEqual({
      category: "Engineering",
      count: 1,
      avgMin: 120,
      avgMax: 160,
    });
    expect(mkt).toEqual({
      category: "Marketing & Sales",
      count: 0,
      avgMin: 0,
      avgMax: 0,
    });
  });

  it("computes analytics KPIs, distributions, and pipeline breakdown", () => {
    const applications: Record<string, JobApplication> = {
      "1": {
        jobId: "1",
        applicantName: "Kamrul",
        applicantEmail: "k@example.com",
        appliedAt: "2026-12-28T00:00:00.000Z",
        stage: "Interviewing",
      },
    };
    const summary = computeAnalytics(sampleJobs, applications, ["2", "3"]);
    expect(summary.totalRoles).toBe(3);
    expect(summary.avgMinSalary).toBe(93);
    expect(summary.avgMaxSalary).toBe(122);
    expect(summary.remoteHybridPercent).toBe(67);
    expect(summary.appliedCount).toBe(1);
    expect(summary.savedCount).toBe(2);
    expect(summary.pipelineBreakdown).toEqual([
      { stage: "Applied", count: 0 },
      { stage: "Interviewing", count: 1 },
      { stage: "Offer", count: 0 },
      { stage: "Rejected", count: 0 },
    ]);
  });
});
