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
export const posts: Post[] = [];
