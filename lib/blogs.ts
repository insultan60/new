export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
  body: { h?: string; p?: string; list?: string[] }[];
};

import archive from "./blog-archive.json";

/** Original Home Physio Pro articles (recovered from the old WordPress site), newest first. */
export const posts: Post[] = [...(archive as Post[])].sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
export const fmtDate = (d: string) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
