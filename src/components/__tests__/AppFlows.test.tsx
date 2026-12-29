import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router-dom";
import type { Job } from "../../types/job";
import App from "../../App";
import Home from "../Home";
import ViewDetails from "../ViewDetails";
import AppliedJobs from "../AppliedJobs";
import AnalyticsDashboard from "../AnalyticsDashboard";
import ErrorPage from "../Error";

vi.mock("recharts", async () => {
  const actual = await vi.importActual<typeof import("recharts")>("recharts");
  return {
    ...actual,
    ResponsiveContainer: ({ children }: { children: ReactNode }) => (
      <div style={{ width: 640, height: 320 }}>{children}</div>
    ),
  };
});

const mockJobs: Job[] = [
  {
    id: "1",
    companyName: "Google LLC",
    companyAccent: "#4285F4",
    companyInitials: "G",
    jobTitle: "Senior Software Engineer",
    category: "Engineering",
    jobStatus: "Remote",
    location: "Dhaka, Bangladesh",
    jobType: "Full Time",
    salaryMin: 115,
    salaryMax: 165,
    salary: "$115K - $165K",
    experienceLevel: "Senior",
    skills: ["TypeScript", "React", "Go"],
    postedAt: "2026-12-26",
    companySize: "10,000+",
    jobDescription: "Build cloud tooling.",
    jobResponsibility: "Ship scalable web platforms.",
    educationalRequirements: "BSc in CS.",
    experience: "4+ years",
    benefits: ["Equity grants"],
    contactInformation: {
      phone: "+880 1750-001122",
      email: "careers@google-demo.example",
    },
  },
  {
    id: "2",
    companyName: "Figma",
    companyAccent: "#A259FF",
    companyInitials: "F",
    jobTitle: "Senior Product Designer",
    category: "Creative Design",
    jobStatus: "Hybrid",
    location: "San Francisco, USA",
    jobType: "Full Time",
    salaryMin: 125,
    salaryMax: 175,
    salary: "$125K - $175K",
    experienceLevel: "Senior",
    skills: ["Figma", "Prototyping"],
    postedAt: "2026-12-27",
    companySize: "1,200+",
    jobDescription: "Design collaborative workflows.",
    jobResponsibility: "Own UX flows.",
    educationalRequirements: "Design portfolio.",
    experience: "4+ years",
    benefits: ["Education stipend"],
    contactInformation: {
      phone: "+1 415-555-0148",
      email: "design@figma-demo.example",
    },
  },
];

function renderApp(initialEntries: string[] = ["/"]) {
  const router = createMemoryRouter(
    [
      {
        path: "/",
        element: <App />,
        errorElement: <ErrorPage />,
        hydrateFallbackElement: <div />,
        children: [
          { index: true, element: <Home />, loader: () => mockJobs },
          {
            path: "viewDetails/:id",
            element: <ViewDetails />,
            loader: () => mockJobs,
          },
          {
            path: "appliedJobs",
            element: <AppliedJobs />,
            loader: () => mockJobs,
          },
          {
            path: "analytics",
            element: <AnalyticsDashboard />,
            loader: () => mockJobs,
          },
        ],
      },
    ],
    { initialEntries }
  );

  return render(<RouterProvider router={router} />);
}

describe("TalentHub interactive flows", () => {
  it("filters jobs via search, work mode chips, category cards, and resets cleanly", async () => {
    const user = userEvent.setup();
    renderApp(["/"]);

    expect(
      await screen.findByText("Senior Software Engineer")
    ).toBeInTheDocument();
    expect(screen.getByText("Senior Product Designer")).toBeInTheDocument();

    const searchInput = screen.getByLabelText("Search jobs");
    await user.type(searchInput, "Figma");
    expect(
      screen.queryByText("Senior Software Engineer")
    ).not.toBeInTheDocument();
    expect(screen.getByText("Senior Product Designer")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Reset Filters" }));
    expect(screen.getByText("Senior Software Engineer")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Remote" }));
    expect(
      screen.queryByText("Senior Product Designer")
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Reset Filters" }));
    await user.click(screen.getByRole("button", { name: /Creative Design/i }));
    expect(screen.getByText("Senior Product Designer")).toBeInTheDocument();
    expect(
      screen.queryByText("Senior Software Engineer")
    ).not.toBeInTheDocument();
  });

  it("bookmarks a job and shows it under the Saved tab in Applied Jobs", async () => {
    const user = userEvent.setup();
    renderApp(["/"]);

    const saveButtons = await screen.findAllByRole("button", {
      name: "Save job",
    });
    await user.click(saveButtons[0]);

    await user.click(screen.getByRole("link", { name: /Applied Jobs/i }));
    await user.click(await screen.findByRole("tab", { name: /Saved \(1\)/i }));
    expect(screen.getByText("Senior Software Engineer")).toBeInTheDocument();
  });

  it("applies via ApplyModal, tracks stage updates, and withdraws an application", async () => {
    const user = userEvent.setup();
    renderApp(["/viewDetails/1"]);

    await user.click(await screen.findByRole("button", { name: "Apply Now" }));
    const dialog = screen.getByRole("dialog");

    await user.type(
      within(dialog).getByLabelText(/Full Name/i),
      "Kamrul Islam"
    );
    await user.type(
      within(dialog).getByLabelText(/Email Address/i),
      "kamrul@example.com"
    );
    await user.type(
      within(dialog).getByLabelText(/Cover Note/i),
      "Excited to join the team!"
    );
    await user.click(
      within(dialog).getByRole("button", { name: "Submit Application" })
    );

    expect(
      await screen.findByText("Application Submitted")
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("link", { name: "Track in Applied Jobs" })
    );
    expect(
      await screen.findByText("Senior Software Engineer")
    ).toBeInTheDocument();

    const stageSelect = screen.getByLabelText(
      "Application stage for Senior Software Engineer"
    );
    await user.selectOptions(stageSelect, "Interviewing");
    expect(stageSelect).toHaveValue("Interviewing");

    await user.click(screen.getByRole("button", { name: "Withdraw" }));
    expect(await screen.findByText("No Applications Yet")).toBeInTheDocument();
  });

  it("posts a new custom job via modal and navigates to its detail page", async () => {
    const user = userEvent.setup();
    renderApp(["/"]);

    const postButtons = await screen.findAllByRole("button", {
      name: /Post a Job/i,
    });
    await user.click(postButtons[0]);

    const dialog = screen.getByRole("dialog");
    await user.type(
      within(dialog).getByLabelText(/Job Title/i),
      "Platform Engineer"
    );
    await user.type(within(dialog).getByLabelText(/Company Name/i), "Linear");
    await user.type(
      within(dialog).getByLabelText(/Location/i),
      "Remote Global"
    );
    await user.type(
      within(dialog).getByLabelText(/Contact Email/i),
      "jobs@linear.example"
    );
    await user.type(
      within(dialog).getByLabelText(/Job Description/i),
      "Build fast developer tools."
    );
    await user.click(
      within(dialog).getByRole("button", { name: "Publish Job" })
    );

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Platform Engineer",
      })
    ).toBeInTheDocument();
  });

  it("toggles dark mode and renders AnalyticsDashboard and 404 page", async () => {
    const user = userEvent.setup();
    renderApp(["/analytics"]);

    expect(
      await screen.findByRole("heading", {
        name: /Career & Job Market Analytics/i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText("Average Salary Range by Category")
    ).toBeInTheDocument();

    const toggleButtons = screen.getAllByRole("button", {
      name: /Switch to dark mode/i,
    });
    await user.click(toggleButtons[0]);
    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  });

  it("renders a clean 404 error page on unknown routes", async () => {
    renderApp(["/does-not-exist"]);
    expect(await screen.findByText("Page Not Found")).toBeInTheDocument();
    expect(screen.getByText("Error 404")).toBeInTheDocument();
  });
});
