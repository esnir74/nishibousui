import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Cta from "@/components/Cta";
import { FadeUp } from "@/components/FadeIn";
import { blogPosts } from "@/data/site";
import { ArrowLeft } from "lucide-react";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | 株式会社西防水`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const others = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <PageHero
        title={post.title}
        en={post.category}
        image={post.image}
        breadcrumb={`ブログ > ${post.title}`}
      />

      <section className="py-20 bg-white">
        <div className="max-w-content mx-auto px-6">
          <FadeUp>
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-6">
                <span className="font-display text-[10px] uppercase tracking-widest border border-copper/40 text-copper px-3 py-1">
                  {post.category}
                </span>
                <time className="text-xs text-muted font-display">
                  {post.date.replace(/-/g, "/")}
                </time>
              </div>
              <h1 className="font-serif text-3xl text-ink mb-8">{post.title}</h1>
              <div className="relative aspect-video mb-10 overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="text-muted leading-loose text-sm space-y-4">
                {post.body.split("\n\n").map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </FadeUp>

          {others.length > 0 && (
            <div className="mt-16 pt-12 border-t border-line">
              <p className="font-display text-xs uppercase tracking-widest text-muted mb-8">
                Other Posts
              </p>
              <div className="grid sm:grid-cols-3 gap-6">
                {others.map((p) => (
                  <Link key={p.slug} href={`/blog/${p.slug}`}>
                    <div className="group overflow-hidden">
                      <div className="relative aspect-video overflow-hidden mb-3">
                        <Image
                          src={p.image}
                          alt={p.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                      </div>
                      <time className="font-display text-[10px] text-muted">
                        {p.date.replace(/-/g, "/")}
                      </time>
                      <h3 className="text-sm text-ink mt-1 group-hover:text-accent transition-colors line-clamp-2">
                        {p.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="mt-12">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
            >
              <ArrowLeft size={14} />
              ブログ一覧に戻る
            </Link>
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
