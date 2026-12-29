import { useEffect, useState } from "react";
import { Link, useLoaderData, useParams } from "react-router-dom";
import ViewSingleDetail from "./ViewSingleDetail";
import { addToDb, isJobApplied } from "../utilities/fakedb";

const ViewDetails = () => {
  const { id } = useParams();
  const jobDetailsArr = useLoaderData();
  const [applied, setApplied] = useState(() => isJobApplied(id));

  useEffect(() => {
    setApplied(isJobApplied(id));
  }, [id]);

  const singleJobDetail = jobDetailsArr.find(
    (singleData) => singleData.id === id
  );

  const handleApplyNow = (jobId) => {
    const didApply = addToDb(jobId);
    if (didApply) {
      setApplied(true);
    }
  };

  if (!singleJobDetail) {
    return (
      <section className="max-w-3xl mx-auto px-6 py-24 text-center">
        <div className="bg-purple-50 border border-purple-100 rounded-2xl p-10">
          <h1 className="font-extrabold text-3xl text-gray-900 mb-3">
            Job Not Found
          </h1>
          <p className="text-gray-600 mb-8">
            We couldn&apos;t find a job listing matching ID &ldquo;{id}&rdquo;.
            It may have been removed or the link may be incorrect.
          </p>
          <Link
            to="/#featured-jobs"
            className="inline-flex items-center justify-center font-bold text-base text-white bg-purple-600 hover:bg-purple-700 py-3 px-6 rounded-lg transition-colors"
          >
            Browse All Jobs
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="bg-purple-50 py-14 lg:py-20 px-6 text-center">
        <h1 className="font-extrabold text-3xl sm:text-4xl text-gray-900 mb-2">
          Job Details
        </h1>
        <p className="font-medium text-base sm:text-lg text-gray-600">
          {singleJobDetail.jobTitle} — {singleJobDetail.companyName}
        </p>
      </div>

      <ViewSingleDetail
        singleJobDetail={singleJobDetail}
        handleApplyNow={handleApplyNow}
        applied={applied}
      />
    </section>
  );
};

export default ViewDetails;
