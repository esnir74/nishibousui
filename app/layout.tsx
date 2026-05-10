import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "株式会社西防水 | 防水工事なら神奈川県横浜市港北区の株式会社西防水へ",
  description:
    "株式会社西防水は神奈川県横浜市港北区に事務所を構え、防水工事を請け負っております。神奈川県・東京都・埼玉県・千葉県にて戸建て住宅やマンションなどに対応しています。ただいま弊社では求人募集中です。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className="h-full">
      <body className="min-h-full flex flex-col font-sans text-ink bg-base antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
