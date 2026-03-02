import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "노마드코리아 — 대한민국 디지털 노마드 도시 랭킹",
  description:
    "디지털 노마드를 위한 국내 도시 랭킹 & 커뮤니티 플랫폼. 생활비, 인터넷 속도, 코워킹 환경을 한눈에 비교하세요.",
  keywords: ["디지털 노마드", "노마드 코리아", "재택근무", "원격근무", "제주", "부산", "강릉"],
  openGraph: {
    title: "노마드코리아 — 대한민국 디지털 노마드 도시 랭킹",
    description: "디지털 노마드를 위한 국내 도시 랭킹 & 커뮤니티 플랫폼",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${geistSans.variable} antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
