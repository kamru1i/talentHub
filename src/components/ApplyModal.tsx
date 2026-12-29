import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { PaperClipIcon, XMarkIcon } from "@heroicons/react/24/outline";
import type { Job } from "../types/job";
import { useJobs } from "../hooks/useJobs";

interface ApplyModalProps {
  job: Job;
  isOpen: boolean;
  onClose: () => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ApplyModal = ({ job, isOpen, onClose }: ApplyModalProps) => {
  const { applyToJob } = useJobs();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [resumeFileName, setResumeFileName] = useState<string | undefined>();
  const [resumeSizeLabel, setResumeSizeLabel] = useState<string | undefined>();
  const [coverNote, setCoverNote] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      setResumeFileName(undefined);
      setResumeSizeLabel(undefined);
      return;
    }
    setResumeFileName(file.name);
    const kb = Math.max(1, Math.round(file.size / 1024));
    setResumeSizeLabel(kb > 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = fullName.trim();
    const cleanEmail = email.trim();

    if (!cleanName) {
      setError("Please enter your full name.");
      return;
    }
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    const ok = applyToJob({
      jobId: job.id,
      applicantName: cleanName,
      applicantEmail: cleanEmail,
      portfolioUrl: portfolioUrl.trim() || undefined,
      resumeFileName,
      coverNote: coverNote.trim() || undefined,
    });

    if (ok) {
      setFullName("");
      setEmail("");
      setPortfolioUrl("");
      setResumeFileName(undefined);
      setResumeSizeLabel(undefined);
      setCoverNote("");
      setError(null);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="apply-modal-title"
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-700 p-6 sm:p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h2
              id="apply-modal-title"
              className="font-extrabold text-2xl text-gray-900 dark:text-white"
            >
              Apply for {job.jobTitle}
            </h2>
            <p className="text-sm text-gray-600 dark:text-slate-400 mt-1">
              {job.companyName} · {job.location} · {job.salary}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close application modal"
            className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
          >
            <XMarkIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-4 rounded-lg bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 px-4 py-3 text-sm font-medium text-red-700 dark:text-red-300"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="apply-full-name"
              className="block text-sm font-bold text-gray-800 dark:text-slate-200 mb-1.5"
            >
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              id="apply-full-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Kamrul Islam"
              className="w-full rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label
              htmlFor="apply-email"
              className="block text-sm font-bold text-gray-800 dark:text-slate-200 mb-1.5"
            >
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              id="apply-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label
              htmlFor="apply-portfolio"
              className="block text-sm font-bold text-gray-800 dark:text-slate-200 mb-1.5"
            >
              Portfolio or LinkedIn URL
            </label>
            <input
              id="apply-portfolio"
              type="url"
              value={portfolioUrl}
              onChange={(e) => setPortfolioUrl(e.target.value)}
              placeholder="https://kamrulislam.me"
              className="w-full rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label
              htmlFor="apply-resume"
              className="block text-sm font-bold text-gray-800 dark:text-slate-200 mb-1.5"
            >
              Resume / CV (metadata saved locally)
            </label>
            <label
              htmlFor="apply-resume"
              className="flex items-center gap-3 rounded-lg border border-dashed border-gray-300 dark:border-slate-600 bg-gray-50 dark:bg-slate-800/60 px-4 py-3 text-sm text-gray-700 dark:text-slate-300 hover:border-purple-400 cursor-pointer transition-colors"
            >
              <PaperClipIcon
                className="h-5 w-5 text-purple-600 dark:text-purple-400 shrink-0"
                aria-hidden="true"
              />
              <span className="truncate">
                {resumeFileName
                  ? `${resumeFileName} (${resumeSizeLabel})`
                  : "Attach PDF or DOCX resume"}
              </span>
            </label>
            <input
              id="apply-resume"
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              className="sr-only"
            />
          </div>

          <div>
            <label
              htmlFor="apply-cover-note"
              className="block text-sm font-bold text-gray-800 dark:text-slate-200 mb-1.5"
            >
              Cover Note
            </label>
            <textarea
              id="apply-cover-note"
              rows={3}
              value={coverNote}
              onChange={(e) => setCoverNote(e.target.value)}
              placeholder="Briefly share why you are a great fit for this role..."
              className="w-full rounded-lg border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-4 py-2.5 text-sm text-gray-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg text-sm font-bold text-gray-700 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg text-sm font-bold text-white bg-purple-600 hover:bg-purple-700 transition-colors shadow-xs"
            >
              Submit Application
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApplyModal;
