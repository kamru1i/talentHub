import { useMemo } from "react";
import { useLoaderData } from "react-router-dom";
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const AssignmentStatistics = () => {
  const rawData = useLoaderData();

  const assignmentData = useMemo(
    () =>
      rawData.map((item) => ({
        ...item,
        result: Number(item.result),
      })),
    [rawData]
  );

  const stats = useMemo(() => {
    if (assignmentData.length === 0) {
      return { total: 0, average: 0, highest: 0 };
    }
    const scores = assignmentData.map((item) => item.result);
    const sum = scores.reduce((acc, score) => acc + score, 0);
    return {
      total: assignmentData.length,
      average: (sum / assignmentData.length).toFixed(1),
      highest: Math.max(...scores),
    };
  }, [assignmentData]);

  return (
    <section className="mb-20 lg:mb-28">
      <div className="bg-purple-50 py-14 lg:py-20 px-6 text-center">
        <h1 className="font-extrabold text-3xl sm:text-4xl text-gray-900">
          Assignment Statistics
        </h1>
      </div>

      <div className="max-w-5xl mx-auto px-6 sm:px-8 mt-12 lg:mt-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-xs">
            <p className="text-sm font-semibold text-gray-500 mb-1">
              Total Assignments
            </p>
            <p className="text-3xl font-extrabold text-gray-900">
              {stats.total}
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-xs">
            <p className="text-sm font-semibold text-gray-500 mb-1">
              Average Score
            </p>
            <p className="text-3xl font-extrabold text-purple-600">
              {stats.average} / 60
            </p>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center shadow-xs">
            <p className="text-sm font-semibold text-gray-500 mb-1">
              Highest Score
            </p>
            <p className="text-3xl font-extrabold text-emerald-600">
              {stats.highest} / 60
            </p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-8 shadow-xs">
          <div className="w-full max-w-4xl mx-auto h-[380px] sm:h-[460px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart
                cx="50%"
                cy="50%"
                outerRadius="70%"
                data={assignmentData}
              >
                <PolarGrid stroke="#DDD6FE" />
                <PolarAngleAxis
                  dataKey="assignmentName"
                  tick={{ fill: "#374151", fontSize: 12 }}
                />
                <PolarRadiusAxis
                  angle={30}
                  domain={[0, 60]}
                  stroke="#9CA3AF"
                  tick={{ fill: "#6B7280", fontSize: 11 }}
                />
                <Tooltip />
                <Radar
                  name="Score"
                  dataKey="result"
                  stroke="#7C3AED"
                  fill="#8B5CF6"
                  fillOpacity={0.45}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-center text-gray-600 font-medium text-base sm:text-lg mt-4">
            <span className="text-gray-900 font-extrabold">Chart: </span>
            Assignment results visualized using a{" "}
            <span className="text-gray-900 font-semibold italic">
              Radar Chart
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default AssignmentStatistics;
