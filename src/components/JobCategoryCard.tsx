import {
  BanknotesIcon,
  CodeBracketIcon,
  MegaphoneIcon,
  PaintBrushIcon,
} from "@heroicons/react/24/outline";
import type { CategorySummary, JobCategoryName } from "../types/job";

interface JobCategoryCardProps {
  summary: CategorySummary;
  isSelected: boolean;
  onSelect: (category: JobCategoryName) => void;
}

const CATEGORY_ICONS = {
  Engineering: CodeBracketIcon,
  "Creative Design": PaintBrushIcon,
  "Marketing & Sales": MegaphoneIcon,
  "Account & Finance": BanknotesIcon,
};

const JobCategoryCard = ({
  summary,
  isSelected,
  onSelect,
}: JobCategoryCardProps) => {
  const Icon = CATEGORY_ICONS[summary.category];

  return (
    <button
      type="button"
      onClick={() => onSelect(summary.category)}
      aria-pressed={isSelected}
      className={`text-left p-6 sm:p-7 rounded-2xl border transition-all group ${
        isSelected
          ? "bg-purple-600 border-purple-600 text-white shadow-lg shadow-purple-500/20"
          : "bg-purple-50/70 dark:bg-slate-900 border-purple-100 dark:border-slate-800 hover:border-purple-300 dark:hover:border-purple-600 hover:shadow-md"
      }`}
    >
      <div
        className={`h-14 w-14 flex justify-center items-center rounded-xl mb-6 transition-colors ${
          isSelected
            ? "bg-white/20 text-white"
            : "bg-purple-100 dark:bg-purple-950/70 text-purple-600 dark:text-purple-400 group-hover:bg-purple-200 dark:group-hover:bg-purple-900/70"
        }`}
      >
        <Icon className="h-7 w-7" aria-hidden="true" />
      </div>

      <h3
        className={`font-extrabold text-xl mb-1.5 ${
          isSelected ? "text-white" : "text-gray-900 dark:text-white"
        }`}
      >
        {summary.category}
      </h3>
      <p
        className={`font-semibold text-sm ${
          isSelected ? "text-purple-100" : "text-gray-600 dark:text-slate-400"
        }`}
      >
        {summary.count} {summary.count === 1 ? "Open Role" : "Open Roles"}
      </p>
      {summary.count > 0 && (
        <p
          className={`text-xs font-medium mt-2 ${
            isSelected
              ? "text-purple-200"
              : "text-purple-700 dark:text-purple-400"
          }`}
        >
          Avg. ${summary.avgMin}K – ${summary.avgMax}K
        </p>
      )}
    </button>
  );
};

export default JobCategoryCard;
