import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";
import Link from "next/link";

const popularTags = ["제주", "부산", "강릉", "전주", "속초", "대전", "경주"];

const slides = [
  {
    label: "제주 바다",
    gradient: "from-cyan-900/70 via-teal-800/60 to-emerald-900/70",
    bg: "bg-[url('/images/jeju.jpg')]",
  },
  {
    label: "부산 광안리",
    gradient: "from-indigo-900/70 via-purple-800/60 to-blue-900/70",
    bg: "bg-[url('/images/busan.jpg')]",
  },
  {
    label: "강릉 카페",
    gradient: "from-amber-900/60 via-orange-800/50 to-yellow-900/60",
    bg: "bg-[url('/images/gangneung.jpg')]",
  },
];

export function HeroSection() {
  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background gradient (replaces real images) */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-teal-800 to-cyan-900" />

      {/* Decorative overlay pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, white 1px, transparent 1px),
            radial-gradient(circle at 75% 75%, white 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Slide indicator dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((slide, i) => (
          <button
            key={i}
            aria-label={`${slide.label}로 이동`}
            className={`w-2 h-2 rounded-full transition-all ${
              i === 0 ? "bg-white w-6" : "bg-white/50"
            }`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-3xl mx-auto space-y-6">
        <p className="text-sm font-medium tracking-widest uppercase text-emerald-300">
          🇰🇷 Korea Nomad Platform
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight drop-shadow-lg">
          대한민국 최고의
          <br />
          노마드 도시를 찾아보세요
        </h1>

        <p className="text-lg sm:text-xl text-white/80 leading-relaxed">
          디지털 노마드를 위한 국내 도시 랭킹 &amp; 커뮤니티 플랫폼
        </p>

        {/* Search Bar */}
        <div className="flex gap-2 max-w-xl mx-auto">
          <div className="relative flex-1">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              size={16}
            />
            <Input
              placeholder="도시명, 지역, 태그로 검색..."
              className="pl-10 h-12 bg-white text-foreground border-0 shadow-lg text-base"
              readOnly
            />
          </div>
          <Button
            size="lg"
            className="h-12 px-6 bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shrink-0"
          >
            탐색 →
          </Button>
        </div>

        {/* Popular Tags */}
        <div className="flex flex-wrap justify-center gap-2">
          <span className="text-sm text-white/60">📍 인기 태그:</span>
          {popularTags.map((tag) => (
            <Link key={tag} href={`/cities?tag=${tag}`}>
              <Badge
                variant="secondary"
                className="bg-white/20 hover:bg-white/30 text-white border-white/30 cursor-pointer transition-colors"
              >
                #{tag}
              </Badge>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
