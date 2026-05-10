"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Shield, Clock, Users, MapPin } from "lucide-react";
import { FadeUp, FadeIn } from "@/components/FadeIn";
import SectionTitle from "@/components/SectionTitle";
import Cta from "@/components/Cta";
import { works, blogPosts, siteConfig } from "@/data/site";

function Hero() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-end overflow-hidden">
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 8, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <Image
          src="/images/34318907_m.jpg"
          alt="防水工事"
          fill
          className="object-cover"
          priority
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-soot/50 via-soot/30 to-soot/70" />

      <div className="relative max-w-content mx-auto px-6 pb-20 w-full">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-display text-xs uppercase tracking-[0.3em] text-accent mb-4"
        >
          Waterproofing Specialist
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-4xl md:text-6xl text-white leading-tight mb-6"
        >
          雨と水から、<br />
          建物の時間を守る。
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-white/80 text-sm md:text-base max-w-lg leading-relaxed mb-10"
        >
          塩ビシート防水工事に特化した専門業者として、
          神奈川・東京・埼玉・千葉の建物をガッチリお守りします。
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 bg-accent text-white px-7 py-3 text-sm font-medium hover:bg-white hover:text-water transition-all"
          >
            お問い合わせ
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 border border-white/50 text-white px-7 py-3 text-sm hover:bg-white/10 transition-all"
          >
            業務案内を見る
          </Link>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
      >
        <span className="font-display text-[10px] uppercase tracking-[0.25em] text-white/50">
          Scroll
        </span>
        <ChevronDown size={14} className="text-white/50" />
      </motion.div>
    </section>
  );
}

function NewsSection() {
  const news = blogPosts.slice(0, 3);
  return (
    <section className="bg-white py-12 border-b border-line">
      <div className="max-w-content mx-auto px-6">
        <div className="flex items-center justify-between mb-6">
          <p className="font-display text-xs uppercase tracking-widest text-muted">
            News
          </p>
          <Link
            href="/blog"
            className="font-display text-xs uppercase tracking-widest text-accent hover:underline"
          >
            View More
          </Link>
        </div>
        <div className="divide-y divide-line">
          {news.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex items-center gap-6 py-4 hover:text-accent transition-colors"
            >
              <time className="font-display text-xs text-muted shrink-0">
                {post.date.replace(/-/g, "/")}
              </time>
              <span className="text-[11px] border border-copper/40 text-copper px-2 py-0.5 shrink-0">
                {post.category}
              </span>
              <span className="text-sm group-hover:translate-x-1 transition-transform truncate">
                {post.title}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="py-24 bg-base">
      <div className="max-w-content mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <FadeUp>
            <SectionTitle en="About Us" ja={"建物の寿命を、\n静かに伸ばす仕事。"} />
            <p className="text-muted leading-loose text-sm mb-6">
              『株式会社西防水』のホームページをご覧いただき、誠にありがとうございます。弊社は神奈川県横浜市港北区に拠点を構え、同県・東京都・埼玉県・千葉県にて活動しております。戸建て・アパート・マンション・店舗の防水工事を手がけております。
            </p>
            <p className="text-muted leading-loose text-sm mb-8">
              弊社は創業以来、塩ビシート防水工事に特化した防水工事業者として今日まで歩み続けてまいりました。業歴約２０年の代表を筆頭に熟練の技能士をそろえておりますので、規模の大きな現場においても高品質な施工を提供いたします。
            </p>
            <Link
              href="/information"
              className="group inline-flex items-center gap-2 text-sm text-water font-medium hover:text-accent transition-colors"
            >
              会社概要を見る
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </FadeUp>

          <FadeIn delay={0.2}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/24462706_s.jpg"
                alt="施工現場"
                fill
                className="object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function StrengthsSection() {
  const strengths = [
    {
      icon: Shield,
      title: "塩ビシート防水に特化",
      body: "創業以来、塩ビシート防水工事に特化した専門業者として歩み続けてきました。難易度の高い施工も確実にこなします。",
    },
    {
      icon: Clock,
      title: "業歴約20年の実績",
      body: "業歴約２０年の代表を筆頭に熟練の技能士をそろえており、規模の大きな現場においても高品質な施工を提供いたします。",
    },
    {
      icon: Users,
      title: "人材育成に取り組む会社",
      body: "おかげさまで多数のご依頼をお寄せいただき、会社の拡大を見据えて人材育成にも取り組んでおります。",
    },
    {
      icon: MapPin,
      title: "地域密着で4都県に対応",
      body: "神奈川県横浜市港北区を拠点に、神奈川県・東京都・埼玉県・千葉県にて活動しております。",
    },
  ];

  return (
    <section className="py-24 bg-linen">
      <div className="max-w-content mx-auto px-6">
        <FadeUp>
          <SectionTitle en="Our Strengths" ja="選ばれる理由" />
        </FadeUp>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line">
          {strengths.map((s, i) => (
            <FadeUp key={i} delay={i * 0.1}>
              <div className="bg-white p-8 h-full hover:-translate-y-1 transition-transform group">
                <div className="w-10 h-10 flex items-center justify-center border border-accent/30 mb-5 group-hover:border-accent transition-colors">
                  <s.icon size={18} className="text-accent" />
                </div>
                <h3 className="font-serif text-base text-ink mb-3">{s.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{s.body}</p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceSection() {
  return (
    <section className="py-24 bg-soot">
      <div className="max-w-content mx-auto px-6">
        <FadeUp>
          <SectionTitle en="Services" ja="業務案内" light />
        </FadeUp>
        <div className="grid md:grid-cols-2 gap-6">
          <FadeUp delay={0.1}>
            <div className="relative aspect-video overflow-hidden group">
              <Image
                src="/images/22875445_s.jpg"
                alt="防水工事"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-soot/50 group-hover:bg-soot/40 transition-colors" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <p className="font-display text-xs uppercase tracking-widest text-accent mb-2">
                  Waterproofing
                </p>
                <h3 className="font-serif text-2xl text-white mb-2">防水工事</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  塩ビシート防水工事に特化した専門業者として、密着工法と機械固定工法で建物を雨水から守ります。
                </p>
              </div>
            </div>
          </FadeUp>

          <div className="grid grid-rows-2 gap-6">
            <FadeUp delay={0.2}>
              <Link href="/work">
                <div className="relative h-full min-h-[160px] overflow-hidden group">
                  <Image
                    src="/images/22799574_s.jpg"
                    alt="施工現場"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-soot/55 group-hover:bg-soot/40 transition-colors" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <p className="font-display text-[10px] uppercase tracking-widest text-accent mb-1">
                      Sheet Work
                    </p>
                    <h3 className="font-serif text-xl text-white">シート防水施工</h3>
                  </div>
                </div>
              </Link>
            </FadeUp>
            <FadeUp delay={0.3}>
              <Link href="/work">
                <div className="relative h-full min-h-[160px] overflow-hidden group">
                  <Image
                    src="/images/23558644_s.jpg"
                    alt="施工現場"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-soot/55 group-hover:bg-soot/40 transition-colors" />
                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <p className="font-display text-[10px] uppercase tracking-widest text-accent mb-1">
                      Maintenance
                    </p>
                    <h3 className="font-serif text-xl text-white">建物の保守管理</h3>
                  </div>
                </div>
              </Link>
            </FadeUp>
          </div>
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 border border-white/30 text-white/80 px-8 py-3 text-sm hover:bg-white/10 transition-all"
          >
            業務案内を詳しく見る
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function WorksSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-content mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <FadeUp>
            <SectionTitle en="Works" ja="施工事例" />
          </FadeUp>
          <Link
            href="/jisseki"
            className="hidden md:flex items-center gap-1 text-xs text-accent font-display uppercase tracking-widest hover:underline"
          >
            一覧を見る
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {works.map((work, i) => (
            <FadeUp key={work.slug} delay={i * 0.1}>
              <Link href={`/jisseki/${work.slug}`}>
                <div className="group overflow-hidden">
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={work.image}
                      alt={work.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="pt-3 pb-1">
                    <p className="font-display text-[10px] uppercase tracking-widest text-accent mb-1">
                      {work.tag}
                    </p>
                    <h3 className="text-sm text-ink font-medium">{work.title}</h3>
                    <p className="text-xs text-muted mt-1">{work.location}</p>
                  </div>
                </div>
              </Link>
            </FadeUp>
          ))}
        </div>
        <div className="mt-8 text-center md:hidden">
          <Link href="/jisseki" className="text-sm text-accent hover:underline">
            施工事例一覧を見る
          </Link>
        </div>
      </div>
    </section>
  );
}

function BlogSection() {
  const posts = blogPosts.slice(0, 4);
  return (
    <section className="py-24 bg-base">
      <div className="max-w-content mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <FadeUp>
            <SectionTitle en="Blog" ja="ブログ" />
          </FadeUp>
          <Link
            href="/blog"
            className="hidden md:flex items-center gap-1 text-xs text-accent font-display uppercase tracking-widest hover:underline"
          >
            View All
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.map((post, i) => (
            <FadeUp key={post.slug} delay={i * 0.1}>
              <Link href={`/blog/${post.slug}`} className="group block">
                <div className="relative aspect-video overflow-hidden mb-3">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <time className="font-display text-[10px] text-muted">
                  {post.date.replace(/-/g, "/")}
                </time>
                <h3 className="text-sm text-ink mt-1 leading-snug group-hover:text-accent transition-colors line-clamp-2">
                  {post.title}
                </h3>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

function CompanySection() {
  return (
    <section className="py-24 bg-linen">
      <div className="max-w-content mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <FadeUp>
            <SectionTitle en="Company" ja="会社情報" />
            <div className="space-y-0">
              {[
                { label: "会社名", value: "株式会社西防水" },
                { label: "所在地", value: siteConfig.address },
                { label: "TEL", value: siteConfig.tel },
                { label: "業務内容", value: "防水工事" },
                { label: "対応エリア", value: "神奈川県・東京都・埼玉県・千葉県" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex gap-6 py-3 border-b border-line text-sm"
                >
                  <dt className="w-24 shrink-0 text-muted font-display text-xs">
                    {row.label}
                  </dt>
                  <dd className="text-ink">{row.value}</dd>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link
                href="/information"
                className="group inline-flex items-center gap-2 text-sm text-water font-medium hover:text-accent transition-colors"
              >
                会社概要を見る
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </FadeUp>

          <FadeIn delay={0.2}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/34081256_s.jpg"
                alt="施工現場"
                fill
                className="object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <NewsSection />
      <AboutSection />
      <StrengthsSection />
      <ServiceSection />
      <WorksSection />
      <BlogSection />
      <CompanySection />
      <Cta />
    </>
  );
}
