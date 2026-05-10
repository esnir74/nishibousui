import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionTitle from "@/components/SectionTitle";
import Cta from "@/components/Cta";
import { FadeUp } from "@/components/FadeIn";

export const metadata = {
  title: "業務案内 | 株式会社西防水",
  description:
    "株式会社西防水の業務案内。塩ビシート防水工事（密着工法・機械固定工法）について詳しく解説しています。",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        title="業務案内"
        en="Services"
        image="/images/22875445_s.jpg"
        breadcrumb="業務案内"
      />

      <section className="py-20 bg-white">
        <div className="max-w-content mx-auto px-6">
          <FadeUp>
            <div className="max-w-3xl mb-16">
              <p className="font-display text-xs uppercase tracking-[0.3em] text-accent mb-3">
                About Our Work
              </p>
              <p className="text-muted leading-loose text-sm mb-4">
                建物は日光・雨・雪・風・紫外線などの影響を受け、徐々に劣化します。防水性能を維持していくためには、およそ１０年を目安にした定期的な保守管理が必要です。
              </p>
              <p className="text-muted leading-loose text-sm">
                神奈川県横浜市港北区の『株式会社西防水』は、防水工事を通じて建物の劣化や漏水による事故を未然に防ぎます。建物の資産価値を維持し、耐久性を向上させるために、日々創意工夫を重ねながら"水"と向き合い、"水"と戦っています。
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="border-t border-line pt-16">
              <SectionTitle en="Waterproofing" ja="防水工事" />

              <div className="grid md:grid-cols-2 gap-16 items-start mb-16">
                <div>
                  <h3 className="font-serif text-xl text-ink mb-4">
                    ◆ 塩ビシート防水とは
                  </h3>
                  <p className="text-muted leading-loose text-sm mb-4">
                    塩ビシート工事は、工事の難易度が高く、すべての業者が施工できるものではありません。
                  </p>
                  <p className="text-muted leading-loose text-sm mb-4">
                    耐候性のある塩化ビニール樹脂に耐久性を付与した塩ビ防水シートは、紫外線や熱、オゾンに対して優れた耐久力があり、寿命が長いのが特長です。耐摩耗性があるので軽歩行が可能で、メンテナンス性に優れ長期的な使用を目的とした場合に最適な工法です。
                  </p>
                  <p className="text-muted leading-loose text-sm">
                    それまでに使っていた防水材にそのまま被せることが可能なので、短期間で低コストな工事をすることができます。
                  </p>
                  <p className="text-muted leading-loose text-sm mt-4">
                    防水シートを下地に貼り付ける「密着工法」とディスク板などを使って固定する「機械固定工法」などがあります。
                  </p>
                </div>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src="/images/24674942_s.jpg"
                    alt="塩ビシート防水"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <FadeUp delay={0.1}>
                  <div className="bg-linen p-8 border-l-2 border-accent">
                    <h3 className="font-serif text-lg text-ink mb-4">密着工法</h3>
                    <p className="text-muted leading-loose text-sm">
                      接着剤などで塩ビ防水シートを貼り付けます。ある程度の強度があるので歩行程度の摩耗に強いのが利点です。デメリットとしては施工後に接着剤が剥がれたり、通気性がない分、下地の影響を受けたりします。
                    </p>
                  </div>
                </FadeUp>
                <FadeUp delay={0.2}>
                  <div className="bg-linen p-8 border-l-2 border-copper">
                    <h3 className="font-serif text-lg text-ink mb-4">機械式固定法</h3>
                    <p className="text-muted leading-loose text-sm">
                      シート銅板を入隅・防水端末に固定し、塩ビシートと接合する工法です。亀裂や振動といった影響を受けることはめったにありません。溶着剤や熱風で瞬時に接合するので、長期間安定した接合面を保つことができます。
                    </p>
                  </div>
                </FadeUp>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="py-16 bg-linen">
        <div className="max-w-content mx-auto px-6">
          <FadeUp>
            <div className="grid sm:grid-cols-3 gap-8">
              {[
                { image: "/images/22799574_s.jpg", label: "ベランダ・バルコニー" },
                { image: "/images/23558644_s.jpg", label: "屋上・共用部" },
                { image: "/images/24674818_s.jpg", label: "戸建て・店舗" },
              ].map((item) => (
                <div key={item.label} className="group overflow-hidden">
                  <div className="relative aspect-video overflow-hidden mb-3">
                    <Image
                      src={item.image}
                      alt={item.label}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <p className="text-sm text-muted text-center">{item.label}</p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      <Cta />
    </>
  );
}
