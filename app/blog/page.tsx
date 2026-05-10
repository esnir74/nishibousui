import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import Cta from "@/components/Cta";
import { FadeUp } from "@/components/FadeIn";
import { blogPosts } from "@/data/site";

export const metadata = {
  title: "ブログ | 株式会社西防水",
  description:
    "株式会社西防水のブログ。施工報告・採用情報・防水工事の知識を発信しています。",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        title="ブログ"
        en="Blog"
        image="/images/24674818_s.jpg"
        breadcrumb="ブログ"
      />

      <section className="py-20 bg-white">
        <div className="max-w-content mx-auto px-6">
          <FadeUp>
            <SectionTitle en="Journal" ja="ブログ一覧" />
          </FadeUp>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, i) => (
              <FadeUp key={post.slug} delay={(i % 3) * 0.1}>
                <Link href={`/blog/${post.slug}`} className="group block">
                  <article className="overflow-hidden border border-line hover:-translate-y-1 transition-transform">
                    <div className="relative aspect-video overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <time className="font-display text-[10px] text-muted">
                          {post.date.replace(/-/g, "/")}
                        </time>
                        <span className="text-[10px] border border-copper/40 text-copper px-2 py-0.5">
                          {post.category}
                        </span>
                      </div>
                      <h2 className="font-serif text-base text-ink group-hover:text-accent transition-colors leading-snug line-clamp-2">
                        {post.title}
                      </h2>
                      <p className="text-xs text-muted mt-2 leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                    </div>
                  </article>
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
