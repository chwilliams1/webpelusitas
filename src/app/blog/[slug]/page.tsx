import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { blogPosts } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import { notFound } from "next/navigation";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Artículo no encontrado" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="pt-24">
      <article className="py-16 md:py-24 px-4">
        <div className="max-w-3xl mx-auto">
          {/* Back link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary-dark transition-colors mb-8"
          >
            <ArrowLeft size={16} />
            Volver al Blog
          </Link>

          {/* Header */}
          <div className="mb-8">
            <span className="inline-block text-xs font-bold text-white px-3 py-1 rounded-full bg-accent mb-4">
              {post.category}
            </span>
            <h1 className="font-[var(--font-fredoka)] text-3xl md:text-4xl lg:text-5xl font-bold text-warm-gray mb-4 leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-warm-gray-light">
              <span className="flex items-center gap-1">
                <Calendar size={14} />
                {formatDate(post.date)}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={14} />
                {post.readTime} de lectura
              </span>
            </div>
          </div>

          {/* Featured image placeholder */}
          <div className="w-full h-64 md:h-80 rounded-[20px] bg-accent/10 flex items-center justify-center mb-10">
            <p className="text-warm-gray-light font-semibold">Imagen del artículo</p>
          </div>

          {/* Content */}
          <div
            className="prose prose-lg max-w-none [&_h2]:font-[var(--font-fredoka)] [&_h2]:text-warm-gray [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-10 [&_h2]:mb-4 [&_h3]:font-[var(--font-fredoka)] [&_h3]:text-warm-gray [&_h3]:text-xl [&_h3]:font-bold [&_h3]:mt-8 [&_h3]:mb-3 [&_p]:text-warm-gray-light [&_p]:leading-relaxed [&_p]:mb-4 [&_strong]:text-warm-gray"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Share / CTA */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="bg-primary/10 rounded-[20px] p-8 text-center">
              <h3 className="font-[var(--font-fredoka)] text-2xl font-bold text-warm-gray mb-3">
                ¿Te gustó este artículo?
              </h3>
              <p className="text-warm-gray-light mb-6">
                Conoce más sobre cómo trabajamos con los niños en Pequeños Exploradores.
              </p>
              <Link
                href="/admision"
                className="inline-block px-6 py-3 bg-accent text-white font-bold rounded-[16px] hover:bg-accent-dark transition-colors"
              >
                Agenda una Visita
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
