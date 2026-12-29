import { useMemo } from "react";
import { useLoaderData } from "react-router-dom";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { ApplicationStage, Job } from "../types/job";
import { computeAnalytics } from "../services/jobsFilter";
import { useJobs } from "../hooks/useJobs";
import { useTheme } from "../hooks/useTheme";

const STAGE_BAR_COLORS: Record<ApplicationStage, string> = {
  Applied: "bg-blue-500",
  Interviewing: "bg-amber-500",
  Offer: "bg-emerald-500",
  Rejected: "bg-red-500",
};

const AnalyticsDashboard = () => {
  const loaderJobs = useLoaderData() as Job[];
  const { mergeJobs, applications, savedJobIds } = useJobs();
  const { theme } = useTheme();

  const allJobs = useMemo(() => mergeJobs(loaderJobs), [mergeJobs, loaderJobs]);
  const analytics = useMemo(
    () => computeAnalytics(allJobs, applications, savedJobIds),
    [allJobs, applications, savedJobIds]
  );

  const isDark = theme === "dark";
  const axisColor = isDark ? "#CBD5E1" : "#374151";
  const gridColor = isDark ? "#334155" : "#E5E7EB";
  const tooltipStyle = {
    backgroundColor: isDark ? "#0F172A" : "#FFFFFF",
    borderColor: isDark ? "#334155" : "#E5E7EB",
    color: isDark ? "#F8FAFC" : "#111827",
    borderRadius: "10px",
    fontSize: "13px",
  };

  return (
    <section className="mb-20 lg:mb-28">
      <div className="bg-purple-50 dark:bg-slate-900 border-b border-purple-100 dark:border-slate-800 py-14 lg:py-18 px-6 text-center">
        <h1 className="font-extrabold text-3xl sm:text-4xl text-gray-900 dark:text-white mb-2">
          Career &amp; Job Market Analytics
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-slate-400 max-w-2xl mx-auto">
          Real-time salary benchmarks, work mode distribution, and your personal
          application pipeline calculated directly from active job listings.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mt-10 space-y-8">
        {/* 4 KPI Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 p-6 shadow-xs">
            <p className="text-xs font-bold uppercase tracking-wide text-gray-500 dark:text-slate-400 mb-1">
              Open Roles
            </p>
            <p className="text-3xl font-extrabold text-gray-900 dark:text-white">
              {analytics.totalRoles}
            </p>
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
              Across 4 core categories
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 p-6 shadow-xs">
            <p className="text-xs font-bold uppercase tracking-wide text-gray-500 dark:text-slate-400 mb-1">
              Avg. Salary Range
            </p>
            <p className="text-3xl font-extrabold text-purple-600 dark:text-purple-400">
              ${analytics.avgMinSalary}K–${analytics.avgMaxSalary}K
            </p>
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
              Annual base estimate (USD)
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 p-6 shadow-xs">
            <p className="text-xs font-bold uppercase tracking-wide text-gray-500 dark:text-slate-400 mb-1">
              Remote &amp; Hybrid
            </p>
            <p className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {analytics.remoteHybridPercent}%
            </p>
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
              Flexible-location roles
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 p-6 shadow-xs">
            <p className="text-xs font-bold uppercase tracking-wide text-gray-500 dark:text-slate-400 mb-1">
              Your Pipeline
            </p>
            <p className="text-3xl font-extrabold text-gray-900 dark:text-white">
              {analytics.appliedCount} / {analytics.savedCount}
            </p>
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">
              Applied / Saved roles
            </p>
          </div>
        </div>

        {/* Charts Row 1: Salary BarChart + Work Mode PieChart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 p-6 shadow-xs">
            <h2 className="font-extrabold text-lg text-gray-900 dark:text-white mb-1">
              Average Salary Range by Category
            </h2>
            <p className="text-xs text-gray-500 dark:text-slate-400 mb-6">
              Comparison of minimum and maximum annual compensation ($K USD)
            </p>
            <div className="w-full h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={analytics.salaryByCategory}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                  <XAxis
                    dataKey="category"
                    tick={{ fill: axisColor, fontSize: 11 }}
                  />
                  <YAxis
                    tickFormatter={(val: number) => `$${val}K`}
                    tick={{ fill: axisColor, fontSize: 11 }}
                  />
                  <Tooltip
                    formatter={(value) => [`$${String(value)}K`, ""]}
                    contentStyle={tooltipStyle}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Bar
                    dataKey="avgMin"
                    name="Avg Min"
                    fill="#A78BFA"
                    radius={[6, 6, 0, 0]}
                  />
                  <Bar
                    dataKey="avgMax"
                    name="Avg Max"
                    fill="#7C3AED"
                    radius={[6, 6, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 p-6 shadow-xs">
            <h2 className="font-extrabold text-lg text-gray-900 dark:text-white mb-1">
              Work Mode Distribution
            </h2>
            <p className="text-xs text-gray-500 dark:text-slate-400 mb-6">
              Share of Remote, Hybrid, and Onsite opportunities
            </p>
            <div className="w-full h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={analytics.workModeDistribution}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="48%"
                    innerRadius={68}
                    outerRadius={105}
                    paddingAngle={4}
                  >
                    {analytics.workModeDistribution.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Charts Row 2: Radar Supply vs Applications + Pipeline Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 p-6 shadow-xs">
            <h2 className="font-extrabold text-lg text-gray-900 dark:text-white mb-1">
              Market Supply vs Your Applications
            </h2>
            <p className="text-xs text-gray-500 dark:text-slate-400 mb-4">
              How your active applications map across available roles by
              category
            </p>
            <div className="w-full h-[340px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart
                  cx="50%"
                  cy="50%"
                  outerRadius="72%"
                  data={analytics.categoryOverview}
                >
                  <PolarGrid stroke={gridColor} />
                  <PolarAngleAxis
                    dataKey="category"
                    tick={{ fill: axisColor, fontSize: 12 }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    tick={{ fill: axisColor, fontSize: 11 }}
                  />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Radar
                    name="Open Roles"
                    dataKey="openRoles"
                    stroke="#7C3AED"
                    fill="#8B5CF6"
                    fillOpacity={0.35}
                  />
                  <Radar
                    name="Applied Roles"
                    dataKey="appliedRoles"
                    stroke="#10B981"
                    fill="#10B981"
                    fillOpacity={0.4}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 p-6 shadow-xs flex flex-col">
            <h2 className="font-extrabold text-lg text-gray-900 dark:text-white mb-1">
              Application Pipeline Stages
            </h2>
            <p className="text-xs text-gray-500 dark:text-slate-400 mb-6">
              Live breakdown of your submitted applications by hiring stage
            </p>

            <div className="space-y-5 flex-1 flex flex-col justify-center">
              {analytics.pipelineBreakdown.map(({ stage, count }) => {
                const percent =
                  analytics.appliedCount > 0
                    ? Math.round((count / analytics.appliedCount) * 100)
                    : 0;
                return (
                  <div key={stage}>
                    <div className="flex items-center justify-between text-sm font-bold mb-1.5">
                      <span className="text-gray-800 dark:text-slate-200">
                        {stage}
                      </span>
                      <span className="text-gray-500 dark:text-slate-400">
                        {count} ({percent}%)
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-gray-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${STAGE_BAR_COLORS[stage]}`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {analytics.appliedCount === 0 && (
              <p className="mt-6 text-xs text-center text-gray-500 dark:text-slate-400 bg-gray-50 dark:bg-slate-800/60 rounded-lg p-3">
                Submit an application from any job detail page to populate your
                pipeline breakdown.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AnalyticsDashboard;
