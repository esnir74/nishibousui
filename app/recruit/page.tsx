import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import Cta from "@/components/Cta";
import { FadeUp } from "@/components/FadeIn";
import { siteConfig } from "@/data/site";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "各種募集 | 株式会社西防水",
  description:
    "株式会社西防水では現場スタッフ・協力会社を募集しております。経験不問、未経験者大歓迎。",
};

export default function RecruitPage() {
  return (
    <>
      <PageHero
        title="各種募集"
        en="Recruit"
        image="/images/3727372_s.jpg"
        breadcrumb="各種募集"
      />

      <section className="py-20 bg-white">
        <div className="max-w-content mx-auto px-6">
          <FadeUp>
            <div className="max-w-3xl mb-16">
              <p className="text-muted leading-loose text-sm">
                神奈川県横浜市港北区に事務所を構える株式会社西防水では、防水工事に携わる現場スタッフや事業拡大にともなう協力会社さまの募集を行なっております。
              </p>
              <p className="text-muted leading-loose text-sm mt-4">
                求人について経験の有無や学歴はいっさい問いません。弊社に在籍しているスタッフも、ほとんどが未経験で入社しております。独自の教育制度でみなさまの成長をバックアップいたしますので、どなたでも安心してご応募ください。「一生モノの技術を身につけたい」「もっとステップアップしたい」という方は、ぜひ弊社にお越しください。
              </p>
            </div>
          </FadeUp>

          <div className="grid md:grid-cols-2 gap-12">
            <FadeUp delay={0.1}>
              <div className="border border-line p-8">
                <p className="font-display text-xs uppercase tracking-widest text-accent mb-3">
                  Partners
                </p>
                <h2 className="font-serif text-2xl text-ink mb-6">協力会社募集</h2>
                <dl className="divide-y divide-line text-sm">
                  {[
                    { label: "業務内容", value: "防水工事" },
                    { label: "対象エリア", value: "神奈川県・東京都・埼玉県・千葉県" },
                    { label: "企業規模", value: "不問　※個人事業主の方も歓迎いたします。" },
                    {
                      label: "応募方法",
                      value: `お問い合わせページからご応募いただくか、下記の電話番号までお気軽にお問い合わせください。電話番号：${siteConfig.mobile}　担当（西）まで`,
                    },
                  ].map((row) => (
                    <div key={row.label} className="flex gap-6 py-3">
                      <dt className="w-24 shrink-0 text-muted font-display text-xs pt-0.5">
                        {row.label}
                      </dt>
                      <dd className="text-ink leading-relaxed">{row.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="text-xs text-muted mt-6 leading-loose">
                  数日経っても折り返しがない場合、システムの不具合によりお問い合わせメールが正常に届いていない可能性がございます。お手数ですが、再度お電話にてご連絡をお願いいたします。
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <div className="border border-line p-8">
                <p className="font-display text-xs uppercase tracking-widest text-accent mb-3">
                  Staff
                </p>
                <h2 className="font-serif text-2xl text-ink mb-6">現場スタッフ募集</h2>
                <dl className="divide-y divide-line text-sm">
                  {[
                    { label: "職種", value: "現場スタッフ　◎未経験者・経験者ともに大歓迎！" },
                    { label: "業務内容", value: "現場における防水工事など　◎まずは簡単な作業からお任せします。" },
                    { label: "雇用形態", value: "正社員　※試用期間あり：3ヶ月" },
                    { label: "募集資格", value: "18歳〜　※普通自動車免許の取得者は歓迎します（AT限定可）" },
                    { label: "就業時間", value: "8:00〜17:00　※現場によって異なる" },
                    { label: "給与", value: "月給：300,000円〜　※試用期間中は日給：13,000円" },
                    { label: "諸手当", value: "残業手当・通勤手当（要相談）・資格取得手当" },
                    { label: "昇給・賞与", value: "昇給：あり（随時）　寸志：あり（業績による）" },
                    { label: "休日・休暇", value: "日曜日・雨天・年末年始・お盆・GW・夏期休暇" },
                    { label: "保険", value: "雇用保険・労働災害保険・健康保険・厚生年金" },
                  ].map((row) => (
                    <div key={row.label} className="flex gap-6 py-3">
                      <dt className="w-24 shrink-0 text-muted font-display text-xs pt-0.5">
                        {row.label}
                      </dt>
                      <dd className="text-ink leading-relaxed">{row.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="text-xs text-muted mt-6 leading-loose">
                  選考プロセス：[応募]→[面接日決定]→[面接]→[内定]
                </p>
              </div>
            </FadeUp>
          </div>

          <FadeUp delay={0.3}>
            <div className="mt-12 p-8 bg-linen text-center">
              <p className="font-serif text-xl text-ink mb-2">
                ご応募はお気軽に
              </p>
              <p className="text-muted text-sm mb-6 leading-loose">
                お問い合わせページからご応募いただくか、下記の電話番号までお気軽にお問い合わせください。<br />
                ※営業電話はお断り
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 bg-water text-white px-8 py-3 text-sm font-medium hover:bg-accent transition-colors"
                >
                  応募・お問い合わせをする
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href={`tel:${siteConfig.mobile}`}
                  className="inline-flex items-center justify-center border border-water text-water px-8 py-3 text-sm font-medium hover:bg-water hover:text-white transition-colors"
                >
                  {siteConfig.mobile}　採用担当（西）まで
                </a>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <Cta message="あなたの「やる気」を全力で応援します。" />
    </>
  );
}
