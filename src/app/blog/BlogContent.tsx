"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, ArrowRight, BookOpen, Apple, Gamepad2, Heart } from "lucide-react";
import { blogPosts } from "@/lib/constants";
import { formatDate } from "@/lib/utils";

const postIcons = [BookOpen, Apple, Gamepad2, Heart];
const postColors = ["#FF6B6B", "#4ECDC4", "#7EC8E3", "#FFC857"];

const categories = ["Todos", "Consejos", "Nutrición", "Educación", "Desarrollo"];

export default function BlogContent() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 bg-primary/5">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-[var(--font-fredoka)] text-4xl md:text-5xl lg:text-6xl font-bold text-warm-gray mb-6">
              Blog para <span className="text-primary">Padres</span>
            </h1>
            <p className="text-warm-gray-light text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">
              Artículos, consejos y recursos para acompañarte en la hermosa aventura de la crianza.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog list */}
      <section className="py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Articles */}
            <div className="lg:col-span-2 space-y-8">
              {blogPosts.map((post, index) => {
                const Icon = postIcons[index % postIcons.length];
                const color = postColors[index % postColors.length];
                return (
                  <motion.article
                    key={post.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="bg-white rounded-[var(--radius-card)] overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col md:flex-row"
                  >
                    {/* Image placeholder */}
                    <div
                      className="h-48 md:h-auto md:w-56 shrink-0 flex items-center justify-center"
                      style={{ backgroundColor: `${color}12` }}
                    >
                      <Icon size={48} style={{ color }} className="opacity-40" />
                    </div>

                    <div className="p-6 flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span
                          className="text-xs font-bold text-white px-2.5 py-1 rounded-full"
                          style={{ backgroundColor: color }}
                        >
                          {post.category}
                        </span>
                        <span className="text-xs text-warm-gray-light flex items-center gap-1">
                          <Clock size={12} />
                          {post.readTime}
                        </span>
                      </div>

                      <h2 className="font-[var(--font-fredoka)] text-xl font-bold text-warm-gray mb-2 group-hover:text-primary transition-colors">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h2>

                      <p className="text-warm-gray-light text-sm leading-relaxed mb-4">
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
                          Leer más <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              {/* Categories */}
              <div className="bg-white rounded-[var(--radius-card)] p-6 shadow-sm">
                <h3 className="font-[var(--font-fredoka)] text-lg font-bold text-warm-gray mb-4">
                  Categorías
                </h3>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <span
                      key={cat}
                      className="px-3 py-1.5 rounded-full text-xs font-bold bg-warm-white text-warm-gray-light hover:bg-primary/10 hover:text-warm-gray cursor-pointer transition-colors"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Popular posts */}
              <div className="bg-white rounded-[var(--radius-card)] p-6 shadow-sm">
                <h3 className="font-[var(--font-fredoka)] text-lg font-bold text-warm-gray mb-4">
                  Artículos Populares
                </h3>
                <ul className="space-y-4">
                  {blogPosts.slice(0, 3).map((post, i) => (
                    <li key={post.slug}>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="flex items-start gap-3 group/link"
                      >
                        <span className="font-[var(--font-fredoka)] text-2xl font-bold text-primary/30">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <p className="text-sm font-bold text-warm-gray group-hover/link:text-primary transition-colors leading-tight">
                            {post.title}
                          </p>
                          <span className="text-xs text-warm-gray-light">{post.readTime}</span>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="bg-accent/10 rounded-[var(--radius-card)] p-6 text-center">
                <h3 className="font-[var(--font-fredoka)] text-lg font-bold text-warm-gray mb-2">
                  ¿Te gustaría conocernos?
                </h3>
                <p className="text-warm-gray-light text-sm mb-4">
                  Agenda una visita y conoce nuestro jardín.
                </p>
                <Link
                  href="/admision"
                  className="inline-block px-5 py-2.5 bg-accent text-white font-bold rounded-[var(--radius-button)] hover:bg-accent-dark transition-colors text-sm"
                >
                  Agenda una Visita
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
