export type Post = {
  title: string;
  summary: string;
  /** ISO date, e.g. "2025-03-14". */
  date: string;
  /** Where the full article lives (Medium, a company blog…). */
  url: string;
  publisher: string;
  readingMinutes?: number;
};

/** Articles published elsewhere, newest first. The blog page links out to them. */
export const posts: Post[] = [
  {
    title: "Memoization and Caching in JavaScript & React: Boosting Performance Like a Pro",
    summary: "How memoization and caching speed up JavaScript and React apps, and when each one is worth it.",
    date: "2025-05-01",
    url: "https://medium.com/@isabellepinheiro00/memoization-and-caching-in-javascript-react-boosting-performance-like-a-pro-ee25fb03a54e",
    publisher: "Medium",
  },
  {
    title: "Understanding Callbacks and Escaping Callback Hell in JavaScript",
    summary: "What callbacks are in asynchronous JavaScript, why nesting them gets messy, and how to get out of it.",
    date: "2025-04-21",
    url: "https://medium.com/@isabellepinheiro00/understanding-callbacks-and-escaping-callback-hell-in-javascript-37e18aad6711",
    publisher: "Medium",
  },
  {
    title: "Understanding async and await in JavaScript",
    summary: "Why logging an API call can print a pending Promise, and how async and await fix it.",
    date: "2025-04-10",
    url: "https://medium.com/@isabellepinheiro00/understanding-async-and-await-in-javascript-405cb545dc24",
    publisher: "Medium",
  },
  {
    title: "Mastering the Event Loop in JavaScript",
    summary: "The event loop explained through the questions it tends to raise in interviews.",
    date: "2025-04-02",
    url: "https://medium.com/@isabellepinheiro00/mastering-the-event-loop-in-javascript-a26039a5381d",
    publisher: "Medium",
  },
  {
    title: "Blog Series: Key Concepts Every Frontend Developer Should Be Able to Explain",
    summary: "The start of a series on the core concepts frontend developers are expected to explain clearly.",
    date: "2025-04-02",
    url: "https://medium.com/@isabellepinheiro00/blog-series-key-concepts-every-frontend-developer-should-be-able-to-explain-7f1af30dc4fd",
    publisher: "Medium",
  },
];
