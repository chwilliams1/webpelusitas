import type { Metadata } from "next";
import BlogContent from "./BlogContent";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Artículos, consejos y tips sobre crianza, educación infantil y desarrollo de niños. Blog de Pequeños Exploradores.",
};

export default function BlogPage() {
  return <BlogContent />;
}
