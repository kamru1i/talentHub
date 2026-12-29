import toast from "react-hot-toast";

const STORAGE_KEY = "applied-job";

const getAppliedJob = () => {
  try {
    const storedJobs = localStorage.getItem(STORAGE_KEY);
    if (!storedJobs) return {};
    const parsed = JSON.parse(storedJobs);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed;
    }
    return {};
  } catch {
    return {};
  }
};

const isJobApplied = (id) => Boolean(getAppliedJob()[id]);

const addToDb = (id) => {
  const appliedJob = getAppliedJob();
  if (!appliedJob[id]) {
    appliedJob[id] = 1;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appliedJob));
    } catch {
      toast.error("Unable to save application. Storage may be unavailable.");
      return false;
    }
    toast.success("Applied Successfully");
    return true;
  }

  toast.error("Already applied");
  return false;
};

const removeFromDb = (id) => {
  const appliedJob = getAppliedJob();
  if (!appliedJob[id]) return false;

  delete appliedJob[id];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appliedJob));
  } catch {
    toast.error("Unable to update applications. Storage may be unavailable.");
    return false;
  }
  toast.success("Application removed");
  return true;
};

export { addToDb, getAppliedJob, isJobApplied, removeFromDb };
