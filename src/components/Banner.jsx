const Banner = () => {
  return (
    <section className="bg-purple-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 lg:pt-8 lg:pb-0 flex flex-col-reverse lg:flex-row justify-between items-center gap-10">
        <div className="w-full lg:w-6/12 text-center lg:text-left lg:pb-16">
          <h1 className="font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-tight text-gray-900">
            One Step <br />
            Closer To Your <br />
            <span className="text-purple-600">Dream Job</span>
          </h1>
          <p className="font-medium text-base sm:text-lg text-gray-600 leading-relaxed my-6 max-w-xl mx-auto lg:mx-0">
            Explore thousands of job opportunities with all the information you
            need. It&apos;s your future. Come find it. Manage all your job
            applications from start to finish.
          </p>
          <a
            href="#featured-jobs"
            className="inline-flex items-center justify-center font-bold text-lg text-white bg-purple-600 hover:bg-purple-700 px-7 py-3.5 rounded-lg transition-colors shadow-xs"
          >
            Get Started
          </a>
        </div>

        <div className="w-full lg:w-6/12 flex justify-center lg:justify-end">
          <img
            className="w-full max-w-md lg:max-w-xl h-auto object-contain"
            src="/Header-image.png"
            alt="Professional smiling in hero banner"
          />
        </div>
      </div>
    </section>
  );
};

export default Banner;
