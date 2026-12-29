const JobCategoryCard = ({ jobDetails }) => {
  const { logo, categoryName, jobStatus } = jobDetails;

  return (
    <div className="text-left p-8 rounded-xl bg-purple-50 border border-purple-100 hover:border-purple-200 transition-colors">
      <div className="bg-purple-100 h-16 w-16 flex justify-center items-center rounded-lg mb-8">
        <img
          className="h-10 w-10 object-contain"
          src={logo}
          alt={`${categoryName} icon`}
        />
      </div>
      <h3 className="font-extrabold text-xl text-gray-900 mb-2">
        {categoryName}
      </h3>
      <p className="font-medium text-sm text-gray-600">{jobStatus}</p>
    </div>
  );
};

export default JobCategoryCard;
