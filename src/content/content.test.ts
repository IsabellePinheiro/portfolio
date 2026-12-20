import { describe, expect, it } from "vitest";
import { cases } from "./cases";
import { posts } from "./posts";

describe("case studies", () => {
  it("have unique slugs, since each one becomes a URL", () => {
    const slugs = cases.map((item) => item.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("use URL-safe slugs", () => {
    for (const item of cases) expect(item.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("explain at least one decision each", () => {
    for (const item of cases) expect(item.decisions.length).toBeGreaterThan(0);
  });
});

describe("blog posts", () => {
  it("have valid ISO dates", () => {
    for (const post of posts) {
      expect(post.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Number.isNaN(Date.parse(post.date))).toBe(false);
    }
  });

  it("are listed newest first", () => {
    const dates = posts.map((post) => post.date);
    expect(dates).toEqual(dates.toSorted().reverse());
  });

  it("link to secure, unique URLs", () => {
    const urls = posts.map((post) => post.url);
    expect(new Set(urls).size).toBe(urls.length);
    for (const url of urls) expect(url).toMatch(/^https:\/\//);
  });
});
