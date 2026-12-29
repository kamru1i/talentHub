const faqItems = [
  {
    question: "When should you use the Context API?",
    answer:
      "Use the Context API when data—such as the current user, theme, or locale—needs to be shared across many components at different nesting levels without passing props through every intermediate component (prop drilling). Wrap the relevant ancestor in a Context Provider and consume the value wherever it is needed with the useContext hook.",
  },
  {
    question: "What is a custom hook?",
    answer:
      "A custom hook is a JavaScript function whose name starts with 'use' and that can call built-in React hooks like useState or useEffect. Custom hooks let you extract and reuse stateful logic across multiple components, improving reusability, readability, and testability.",
  },
  {
    question: "What is useRef?",
    answer:
      "useRef is a built-in React hook that returns a mutable ref object whose .current property persists across renders. Unlike state, updating a ref does not trigger a re-render. It is commonly used to access DOM elements directly (such as focusing an input) or to store mutable values like timer IDs.",
  },
  {
    question: "What is useMemo?",
    answer:
      "useMemo is a built-in React hook that caches the result of an expensive computation between renders and only recalculates it when one of its dependencies changes. It helps optimize performance by avoiding unnecessary re-computation and preserving referential equality for derived objects or arrays.",
  },
];

const Blog = () => {
  return (
    <section className="mb-20 lg:mb-28">
      <div className="bg-purple-50 py-14 lg:py-20 px-6 text-center">
        <h1 className="font-extrabold text-3xl sm:text-4xl text-gray-900">
          Blog Q &amp; A
        </h1>
      </div>

      <div className="max-w-4xl mx-auto px-6 sm:px-8 mt-14 lg:mt-16">
        {faqItems.map((item, index) => (
          <details
            key={item.question}
            open={index === 0}
            className="collapse collapse-plus bg-base-100 border border-gray-200 rounded-xl mb-4 shadow-xs"
          >
            <summary className="collapse-title text-lg sm:text-xl font-bold text-gray-900">
              {item.question}
            </summary>
            <div className="collapse-content text-gray-600 leading-relaxed">
              <p>{item.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
};

export default Blog;
