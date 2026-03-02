import Link from "next/link";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  "도시 랭킹": [
    { label: "전체 도시", href: "/cities" },
    { label: "지역별 도시", href: "/cities/region" },
    { label: "계절별 추천", href: "/cities/season" },
    { label: "도시 비교", href: "/compare" },
  ],
  커뮤니티: [
    { label: "채팅", href: "/community/chat" },
    { label: "밋업", href: "/community/meetup" },
    { label: "리뷰", href: "/community/reviews" },
    { label: "노마드 지도", href: "/map" },
  ],
  정보: [
    { label: "소개", href: "/about" },
    { label: "광고문의", href: "/advertise" },
    { label: "개인정보처리방침", href: "/privacy" },
    { label: "이용약관", href: "/terms" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2 text-white">
              <span className="text-xl">⛺</span>
              <span className="font-bold text-lg">노마드코리아</span>
            </Link>
            <p className="text-sm leading-relaxed text-zinc-500">
              대한민국 디지털 노마드 도시 랭킹 플랫폼
            </p>
          </div>

          {/* Link Groups */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group} className="space-y-3">
              <h3 className="text-sm font-semibold text-zinc-300">{group}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm hover:text-zinc-200 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="my-8 bg-zinc-800" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-600">
          <p>© 2026 노마드코리아. All rights reserved.</p>
          <p>대한민국 어디서든 일하고 싶은 사람들을 위해</p>
        </div>
      </div>
    </footer>
  );
}
