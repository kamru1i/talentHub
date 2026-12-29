import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-300 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 border-b border-gray-800 pb-12">
          <div className="sm:col-span-2 lg:col-span-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 font-extrabold text-2xl sm:text-3xl tracking-tight text-white mb-4"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-purple-600 text-white text-lg font-extrabold">
                T
              </span>
              <span>
                Talent<span className="text-purple-400">Hub</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              Connecting skilled professionals with transparent, modern teams
              worldwide. Search curated roles, inspect salary trends, and track
              every application in one place.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://github.com/kamru1i/talentHub"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub repository"
                className="h-9 w-9 rounded-lg bg-gray-900 border border-gray-800 inline-flex items-center justify-center text-gray-300 hover:text-white hover:border-purple-500 transition-colors"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                </svg>
              </a>
              <a
                href="https://kamrulislam.me"
                target="_blank"
                rel="noreferrer"
                aria-label="Developer portfolio website"
                className="h-9 w-9 rounded-lg bg-gray-900 border border-gray-800 inline-flex items-center justify-center text-gray-300 hover:text-white hover:border-purple-500 transition-colors"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="h-9 w-9 rounded-lg bg-gray-900 border border-gray-800 inline-flex items-center justify-center text-gray-300 hover:text-white hover:border-purple-500 transition-colors"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M6.94 8.5H3.56V19h3.38V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 12.96c0-3.13-1.67-4.58-3.9-4.58-1.8 0-2.61.99-3.06 1.69V8.5h-3.38c.04.95 0 10.5 0 10.5h3.38v-5.86c0-.31.02-.63.11-.85.25-.63.82-1.28 1.78-1.28 1.26 0 1.76.96 1.76 2.37V19h3.31v-6.04Z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-base text-white mb-4">Explore</h3>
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
                <Link
                  to="/analytics"
                  className="hover:text-white transition-colors"
                >
                  Market Analytics
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-base text-white mb-4">
              Candidates
            </h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link
                  to="/appliedJobs"
                  className="hover:text-white transition-colors"
                >
                  Applied &amp; Saved Jobs
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white transition-colors">
                  Engineering Q&amp;A
                </Link>
              </li>
              <li>
                <Link
                  to="/#featured-jobs"
                  className="hover:text-white transition-colors"
                >
                  Remote Roles
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-base text-white mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>Dhaka &amp; Global Remote</li>
              <li>
                <a
                  href="https://kamrulislam.me"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  kamrulislam.me
                </a>
              </li>
              <li>hello@talenthub.example</li>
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
            Built with React 19, TypeScript &amp; Vite · Deployed on Netlify
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
