import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import Cta from "@/components/Cta";
import { FadeUp } from "@/components/FadeIn";
import { siteConfig } from "@/data/site";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "求人情報 | 株式会社西防水",
  description:
    "株式会社西防水の求人情報。未経験者・経験者ともに大歓迎。月給30万円〜。資格取得支援制度あり。",
};

export default function KyujinPage() {
  return (
    <>
      <PageHero
        title="求人情報"
        en="Job Openings"
        image="/images/3727372_s.jpg"
        breadcrumb="求人情報"
      />

      <section className="py-20 bg-white">
        <div className="max-w-content mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-20 items-start">
            <FadeUp>
              <SectionTitle en="Staff Recruit" ja="現場スタッフ募集" />
              <p className="text-muted leading-loose text-sm mb-8">
                ただいま『株式会社西防水』では現場スタッフを求人募集中です！経験の有無はいっさい問いません。やる気があればどなたでも大歓迎です。弊社の防水工として活躍している現場スタッフは、ほぼ全員が未経験でこの仕事を始めています。社内独自の教育制度によって経験がなくても一人前の技術を身につけることが可能ですので、安心してご応募ください。
              </p>
              <p className="text-muted leading-loose text-sm mb-8">
                現場で必要となる資格の取得にあたっては資格取得支援制度で会社がサポートします。この制度を利用して「１級防水施工技能士」などの国家資格にもチャレンジしていただけますので、ステップアップしたい方には最適な環境です。
              </p>
              <dl className="divide-y divide-line text-sm">
                {[
                  { label: "職種", value: "現場スタッフ　◎未経験者・経験者ともに大歓迎！" },
                  { label: "業務内容", value: "現場における防水工事など　◎まずは簡単な作業からお任せします。" },
                  { label: "雇用形態", value: "正社員　※試用期間あり：3ヶ月" },
                  { label: "募集資格", value: "18歳〜　※普通自動車免許の取得者は歓迎します（AT限定可）　※「1級防水施工技能士」の資格取得者は優遇します。" },
                  { label: "就業時間", value: "8:00〜17:00　※現場によって異なる" },
                  { label: "給与", value: "月給：300,000円〜　※試用期間中は日給：13,000円　※経験・能力・保有資格に応じて決定" },
                  { label: "諸手当", value: "残業手当・通勤手当（要相談）・資格取得手当" },
                  { label: "昇給・賞与", value: "昇給：あり（随時）　寸志：あり（業績による）" },
                  { label: "休日・休暇", value: "日曜日・雨天・年末年始・お盆・GW・夏期休暇" },
                  { label: "保険・福利厚生", value: "雇用保険・労働災害保険・健康保険・厚生年金" },
                  { label: "選考プロセス", value: "[応募]→[面接日決定]→[面接]→[内定]" },
                ].map((row) => (
                  <div key={row.label} className="flex gap-6 py-3">
                    <dt className="w-28 shrink-0 text-muted font-display text-xs pt-0.5">
                      {row.label}
                    </dt>
                    <dd className="text-ink leading-relaxed">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </FadeUp>

            <div className="space-y-8">
              <FadeUp delay={0.2}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src="/images/5050292_s.jpg"
                    alt="求人"
                    fill
                    className="object-cover"
                  />
                </div>
              </FadeUp>
              <FadeUp delay={0.3}>
                <div className="bg-linen p-8">
                  <h3 className="font-serif text-lg text-ink mb-4">
                    ご応募はお気軽に！
                  </h3>
                  <p className="text-muted text-sm leading-loose mb-6">
                    お問い合わせページからご応募いただくか、下記の電話番号までお気軽にお問い合わせください。電話番号：{siteConfig.mobile}　採用担当（西）まで
                  </p>
                  <p className="text-xs text-muted leading-loose mb-6">
                    数日経っても折り返しがない場合、システムの不具合によりお問い合わせメールが正常に届いていない可能性がございます。お手数ですが、再度お電話にてご連絡をお願いいたします。
                  </p>
                  <p className="text-xs text-muted mb-6">※営業電話はお断り</p>
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 bg-water text-white px-6 py-3 text-sm font-medium hover:bg-accent transition-colors"
                  >
                    応募・お問い合わせをする
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      <Cta message="あなたの「やる気」を全力で応援します。" />
    </>
  );
}
