"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, ArrowRight, BookOpen, Apple, Gamepad2 } from "lucide-react";
import { blogPosts } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import SectionTitle from "../shared/SectionTitle";

const postIcons = [BookOpen, Apple, Gamepad2];
const postColors = ["#FF6B6B", "#4ECDC4", "#7EC8E3"];

export default function BlogPreview() {
  const featured = blogPosts.slice(0, 3);

  return (
    <section className="py-16 md:py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Blog para Padres"
          subtitle="Consejos, tips y artículos sobre crianza y educación infantil."
          color="#FFC857"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-10">
          {featured.map((post, index) => {
            const Icon = postIcons[index % postIcons.length];
            return (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white rounded-[var(--radius-card)] overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
              >
                {/* Image placeholder */}
                <div
                  className="h-44 flex items-center justify-center"
                  style={{ backgroundColor: `${postColors[index % postColors.length]}15` }}
                >
                  <Icon
                    size={48}
                    style={{ color: postColors[index % postColors.length] }}
                    className="opacity-50"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-bold text-white px-2.5 py-1 rounded-full" style={{ backgroundColor: postColors[index % postColors.length] }}>
                      {post.category}
                    </span>
                    <span className="text-xs text-warm-gray-light flex items-center gap-1">
                      <Clock size={12} />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-[var(--font-fredoka)] text-lg font-bold text-warm-gray mb-2 group-hover:text-primary transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>

                  <p className="text-warm-gray-light text-sm leading-relaxed mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-warm-gray-light">
                      {formatDate(post.date)}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-sm font-bold text-primary hover:text-primary-dark transition-colors flex items-center gap-1"
                    >
                      Leer más
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary font-bold rounded-[var(--radius-button)] hover:bg-primary hover:text-warm-gray transition-all duration-200"
          >
            Ver todos los artículos
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
