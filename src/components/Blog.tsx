interface FaqItem {
  tag: string;
  readTime: string;
  question: string;
  answer: string;
}

const faqItems: FaqItem[] = [
  {
    tag: "Architecture",
    readTime: "2 min read",
    question: "When should you use the Context API vs local state?",
    answer:
      "Keep state local with useState whenever only one component or close children need it. Reach for the Context API when cross-cutting state—such as theme preferences, authenticated users, or TalentHub's job applications and bookmarks—needs to stay synchronized across distant routes without prop drilling.",
  },
  {
    tag: "Patterns",
    readTime: "2 min read",
    question: "What makes a great custom React hook?",
    answer:
      "A custom hook starts with 'use', composes built-in hooks cleanly, and encapsulates a single reusable concern with a small, predictable API. Examples in this app include useTheme() and useJobs(), which decouple UI components from context internals and persistence logic.",
  },
  {
    tag: "Hooks",
    readTime: "1 min read",
    question: "How does useRef differ from useState?",
    answer:
      "Updating useState schedules a re-render so the UI reflects the new value. Updating ref.current mutates a persistent container silently without re-rendering—making useRef ideal for DOM element references, outside-click detection containers, timers, or previous-value tracking.",
  },
  {
    tag: "Performance",
    readTime: "2 min read",
    question: "When does useMemo actually improve performance?",
    answer:
      "useMemo shines when deriving expensive values (like filtering, sorting, and aggregating large datasets for analytics charts) or stabilizing object/array references passed to memoized children. Avoid wrapping trivial expressions where memoization overhead exceeds the computation cost.",
  },
  {
    tag: "Career",
    readTime: "3 min read",
    question: "What do hiring managers look for in a frontend portfolio app?",
    answer:
      "Strong portfolio projects go beyond happy-path UI: clean TypeScript types, thoughtful empty and error states, accessible keyboard interactions, responsive layouts, automated unit/integration tests, CI checks on pull requests, clear README documentation, and a fast deployed link.",
  },
];

const Blog = () => {
  return (
    <section className="mb-20 lg:mb-28">
      <div className="bg-purple-50 dark:bg-slate-900 border-b border-purple-100 dark:border-slate-800 py-14 lg:py-18 px-6 text-center">
        <h1 className="font-extrabold text-3xl sm:text-4xl text-gray-900 dark:text-white mb-2">
          Engineering Q &amp; A
        </h1>
        <p className="text-sm sm:text-base text-gray-600 dark:text-slate-400">
          Practical answers on React architecture, hooks, performance, and
          interview readiness.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-6 sm:px-8 mt-12">
        {faqItems.map((item, index) => (
          <details
            key={item.question}
            open={index === 0}
            className="collapse collapse-plus bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl mb-4 shadow-xs"
          >
            <summary className="collapse-title text-lg sm:text-xl font-bold text-gray-900 dark:text-white pr-12">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300">
                  {item.tag}
                </span>
                <span className="text-xs font-medium text-gray-400 dark:text-slate-500">
                  {item.readTime}
                </span>
              </div>
              <span>{item.question}</span>
            </summary>
            <div className="collapse-content text-gray-600 dark:text-slate-300 leading-relaxed">
              <p>{item.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
};

export default Blog;
