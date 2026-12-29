import { getCompanyLogo } from "./companyLogos";

interface CompanyBadgeProps {
  initials: string;
  accent: string;
  companyName: string;
  size?: "sm" | "md" | "lg";
}

const LOGO_SIZE_CLASSES = {
  sm: "h-10 w-10 p-2 rounded-xl",
  md: "h-12 w-12 p-2.5 rounded-xl",
  lg: "h-16 w-16 p-3.5 rounded-2xl",
};

const MONOGRAM_SIZE_CLASSES = {
  sm: "h-10 w-10 text-sm rounded-xl",
  md: "h-12 w-12 text-base rounded-xl",
  lg: "h-16 w-16 text-xl rounded-2xl",
};

const CompanyBadge = ({
  initials,
  accent,
  companyName,
  size = "md",
}: CompanyBadgeProps) => {
  const logo = getCompanyLogo(companyName);

  if (logo) {
    return (
      <div
        role="img"
        aria-label={`${companyName} logo`}
        className={`${LOGO_SIZE_CLASSES[size]} shrink-0 inline-flex items-center justify-center shadow-xs transition-colors ${
          logo.tileClassName ??
          "bg-white dark:bg-slate-800/90 border border-gray-200/90 dark:border-slate-700/80"
        }`}
      >
        {logo.icon}
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${companyName} badge`}
      style={{ backgroundColor: accent }}
      className={`${MONOGRAM_SIZE_CLASSES[size]} shrink-0 inline-flex items-center justify-center font-extrabold tracking-tight text-white shadow-xs ring-1 ring-black/10 dark:ring-white/15 select-none`}
    >
      {initials}
    </div>
  );
};

export default CompanyBadge;
