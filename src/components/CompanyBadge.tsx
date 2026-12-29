interface CompanyBadgeProps {
  initials: string;
  accent: string;
  companyName: string;
  size?: "sm" | "md" | "lg";
}

const SIZE_CLASSES = {
  sm: "h-10 w-10 text-sm rounded-lg",
  md: "h-12 w-12 text-base rounded-xl",
  lg: "h-16 w-16 text-xl rounded-2xl",
};

const CompanyBadge = ({
  initials,
  accent,
  companyName,
  size = "md",
}: CompanyBadgeProps) => {
  return (
    <div
      role="img"
      aria-label={`${companyName} badge`}
      style={{ backgroundColor: accent }}
      className={`${SIZE_CLASSES[size]} shrink-0 inline-flex items-center justify-center font-extrabold tracking-tight text-white shadow-xs ring-1 ring-black/10 dark:ring-white/15 select-none`}
    >
      {initials}
    </div>
  );
};

export default CompanyBadge;
