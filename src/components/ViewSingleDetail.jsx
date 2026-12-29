import ViewSingleDetailsCard from "./ViewSingleDetailsCard";

const ViewSingleDetail = ({ singleJobDetail, handleApplyNow, applied }) => {
  const {
    jobDescription,
    jobResponsibility,
    educationalRequirements,
    experience,
  } = singleJobDetail;

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 my-16 lg:my-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
      <div className="lg:col-span-8 text-left space-y-8">
        <div>
          <h2 className="font-extrabold text-lg text-gray-900 mb-2">
            Job Description
          </h2>
          <p className="text-base text-gray-600 leading-relaxed">
            {jobDescription}
          </p>
        </div>

        <div>
          <h2 className="font-extrabold text-lg text-gray-900 mb-2">
            Job Responsibility
          </h2>
          <p className="text-base text-gray-600 leading-relaxed">
            {jobResponsibility}
          </p>
        </div>

        <div>
          <h2 className="font-extrabold text-lg text-gray-900 mb-2">
            Educational Requirements
          </h2>
          <p className="text-base text-gray-600 leading-relaxed">
            {educationalRequirements}
          </p>
        </div>

        <div>
          <h2 className="font-extrabold text-lg text-gray-900 mb-2">
            Experiences
          </h2>
          <p className="text-base text-gray-600 leading-relaxed">{experience}</p>
        </div>
      </div>

      <div className="lg:col-span-4">
        <ViewSingleDetailsCard
          singleJobDetail={singleJobDetail}
          handleApplyNow={handleApplyNow}
          applied={applied}
        />
      </div>
    </div>
  );
};

export default ViewSingleDetail;
