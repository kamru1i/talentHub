import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-16 lg:pt-24 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 border-b border-gray-800 pb-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              to="/"
              className="inline-block font-extrabold text-2xl sm:text-3xl tracking-tight text-white mb-4"
            >
              Talent<span className="text-purple-400">Hub</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Connecting skilled professionals with leading companies worldwide.
              We prioritize quality opportunities tailored to your career.
            </p>
            <img
              src="https://i.ibb.co/SJM044m/Group-9969.png"
              alt="Social media icons"
              className="h-9 w-auto"
            />
          </div>

          <div>
            <h3 className="font-semibold text-lg text-white mb-4">Company</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/#featured-jobs"
                  className="hover:text-white transition-colors"
                >
                  Featured Jobs
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg text-white mb-4">Explore</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link
                  to="/appliedJobs"
                  className="hover:text-white transition-colors"
                >
                  Applied Jobs
                </Link>
              </li>
              <li>
                <Link
                  to="/statistics"
                  className="hover:text-white transition-colors"
                >
                  Statistics
                </Link>
              </li>
              <li>
                <Link
                  to="/#featured-jobs"
                  className="hover:text-white transition-colors"
                >
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg text-white mb-4">Support</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>Help Desk</li>
              <li>Become a Partner</li>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg text-white mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>524 Broadway, NYC</li>
              <li>+1 777 - 978 - 5570</li>
              <li>support@talenthub.example</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 text-sm text-gray-400 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>
            © {currentYear}{" "}
            <span className="font-semibold text-gray-200">TalentHub</span>. All
            Rights Reserved.
          </p>
          <p>
            Powered by{" "}
            <span className="font-semibold text-gray-200">TalentHub</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
