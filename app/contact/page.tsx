import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import { FadeUp } from "@/components/FadeIn";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "お問い合わせ | 株式会社西防水",
  description:
    "株式会社西防水へのお問い合わせ。防水工事のご相談・お見積もりはお気軽にご連絡ください。",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="お問い合わせ"
        en="Contact"
        image="/images/24462706_s.jpg"
        breadcrumb="お問い合わせ"
      />

      <section className="py-20 bg-white">
        <div className="max-w-content mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-20">
            <FadeUp>
              <SectionTitle en="Contact Us" ja="ご連絡はこちら" />
              <div className="space-y-8">
                <div className="border-l-2 border-accent pl-6">
                  <p className="text-xs text-muted font-display uppercase tracking-widest mb-2">
                    Phone
                  </p>
                  <a
                    href={`tel:${siteConfig.tel}`}
                    className="text-2xl font-display font-semibold text-water hover:text-accent transition-colors"
                  >
                    {siteConfig.tel}
                  </a>
                  <p className="text-xs text-muted mt-1">
                    担当者直通：{siteConfig.mobile}
                  </p>
                  <p className="text-xs text-muted mt-1">※営業電話はお断り</p>
                </div>
                <div className="border-l-2 border-line pl-6">
                  <p className="text-xs text-muted font-display uppercase tracking-widest mb-2">
                    Address
                  </p>
                  <address className="not-italic text-sm text-ink leading-relaxed">
                    {siteConfig.address}
                  </address>
                </div>
                <div className="border-l-2 border-line pl-6">
                  <p className="text-xs text-muted font-display uppercase tracking-widest mb-2">
                    Hours
                  </p>
                  <p className="text-sm text-ink">
                    {siteConfig.hours}
                    <span className="text-muted text-xs ml-3">
                      定休日：{siteConfig.holiday}
                    </span>
                  </p>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.15}>
              <p className="font-display text-xs uppercase tracking-widest text-accent mb-3">
                Inquiry Form
              </p>
              <h2 className="font-serif text-2xl text-ink mb-8">
                メールでのお問い合わせ
              </h2>
              <form className="space-y-5">
                <div>
                  <label className="block text-xs text-muted mb-1.5">
                    お名前 <span className="text-accent">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full border border-line bg-base px-4 py-3 text-sm text-ink placeholder:text-muted/50 focus:outline-none focus:border-accent transition-colors"
                    placeholder="山田 太郎"
                  />
                </div>
                <div>
                  <label className="block text-xs text-muted mb-1.5">
                    メールアドレス <span className="text-accent">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    className="w-full border border-line bg-base px-4 py-3 text-sm text-ink placeholder:text-muted/50 focus:outline-none focus:border-accent transition-colors"
                    placeholder="example@email.com"
                  />
                </div>
                <div>
                  <label className="block text-xs text-muted mb-1.5">
                    お電話番号 <span className="text-accent">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full border border-line bg-base px-4 py-3 text-sm text-ink placeholder:text-muted/50 focus:outline-none focus:border-accent transition-colors"
                    placeholder="090-0000-0000"
                  />
                </div>
                <div>
                  <label className="block text-xs text-muted mb-1.5">
                    お問い合わせ内容
                  </label>
                  <textarea
                    rows={5}
                    className="w-full border border-line bg-base px-4 py-3 text-sm text-ink placeholder:text-muted/50 focus:outline-none focus:border-accent transition-colors resize-none"
                    placeholder="お問い合わせ内容をご記入ください"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-water text-white py-3 text-sm font-medium hover:bg-accent transition-colors"
                >
                  送信する
                </button>
              </form>
            </FadeUp>
          </div>
        </div>
      </section>
    </>
  );
}
