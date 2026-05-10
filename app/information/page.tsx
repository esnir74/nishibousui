import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import Cta from "@/components/Cta";
import { FadeUp, FadeIn } from "@/components/FadeIn";
import { companyInfo, siteConfig } from "@/data/site";

export const metadata = {
  title: "会社概要 | 株式会社西防水",
  description:
    "株式会社西防水の会社概要。所在地・代表・業務内容・対応エリアなど。",
};

export default function InformationPage() {
  return (
    <>
      <PageHero
        title="会社概要"
        en="Company"
        image="/images/5050292_s.jpg"
        breadcrumb="会社概要"
      />

      <section className="py-20 bg-white">
        <div className="max-w-content mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-20 items-start">
            <FadeUp>
              <SectionTitle en="Company Info" ja="会社概要" />
              <dl className="divide-y divide-line">
                {companyInfo.map((row) => (
                  <div key={row.label} className="flex gap-8 py-4 text-sm">
                    <dt className="w-32 shrink-0 text-muted font-display text-xs pt-0.5">
                      {row.label}
                    </dt>
                    <dd className="text-ink leading-relaxed">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-8 pt-6 border-t border-line">
                <p className="text-xs text-muted mb-1">お電話でのお問い合わせ</p>
                <a
                  href={`tel:${siteConfig.tel}`}
                  className="font-display text-2xl text-water font-semibold hover:text-accent transition-colors"
                >
                  {siteConfig.tel}
                </a>
                <p className="text-xs text-muted mt-1">
                  担当者直通：
                  <a
                    href={`tel:${siteConfig.mobile}`}
                    className="hover:text-accent transition-colors"
                  >
                    {siteConfig.mobile}
                  </a>
                  　※営業電話はお断り
                </p>
                <p className="text-xs text-muted mt-1">
                  営業時間：{siteConfig.hours}　定休日：{siteConfig.holiday}
                </p>
              </div>
            </FadeUp>

            <FadeIn delay={0.2}>
              <div className="space-y-4">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src="/images/34203534_s.jpg"
                    alt="施工現場"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src="/images/22096224_s.jpg"
                    alt="防水工事"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-16 bg-linen">
        <div className="max-w-content mx-auto px-6">
          <FadeUp>
            <div className="max-w-2xl">
              <p className="font-display text-xs uppercase tracking-widest text-accent mb-3">
                Access
              </p>
              <h2 className="font-serif text-2xl text-ink mb-6">アクセス</h2>
              <address className="not-italic text-sm text-muted leading-loose">
                {siteConfig.address}
              </address>
            </div>
          </FadeUp>
        </div>
      </section>

      <Cta />
    </>
  );
}
