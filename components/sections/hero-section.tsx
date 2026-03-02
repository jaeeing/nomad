import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";
import Link from "next/link";

const popularTags = ["제주", "부산", "강릉", "전주", "속초", "대전", "경주"];

const slides = [
  { label: "제주 바다" },
  { label: "부산 광안리" },
  { label: "강릉 카페" },
];

export function HeroSection() {
  return (
    <section
      className="relative min-h-[600px] flex items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, #e8f4e8 0%, #faf7f0 40%, #f5e6c8 100%)" }}
    >
      {/* Nature pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, #4a7c59 2px, transparent 2px),
            radial-gradient(circle at 80% 20%, #c4714a 1px, transparent 1px)`,
          backgroundSize: "80px 80px, 100px 100px",
        }}
      />
      <div className="absolute top-20 right-20 w-48 h-48 rounded-full opacity-10" style={{ background: "#4a7c59" }} />
      <div className="absolute bottom-20 left-10 w-32 h-32 rounded-full opacity-8" style={{ background: "#c4714a" }} />

      {/* Slide dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((slide, i) => (
          <button
            key={i}
            aria-label={`${slide.label}로 이동`}
            className="h-2 rounded-full transition-all"
            style={{
              width: i === 0 ? "24px" : "8px",
              background: i === 0 ? "#4a7c59" : "rgba(74,124,89,0.3)",
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-[#2d3a2e] px-4 max-w-3xl mx-auto space-y-6">
        <p className="text-sm font-medium tracking-widest uppercase text-[#7cb889]">
          🌿 Korea Nomad Platform
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
          대한민국 최고의
          <br />
          <span className="text-[#4a7c59]">노마드 도시</span>를 찾아보세요
        </h1>

        <p className="text-lg sm:text-xl text-[#6b7c6b] leading-relaxed">
          디지털 노마드를 위한 국내 도시 랭킹 &amp; 커뮤니티 플랫폼
        </p>

        {/* Search Bar */}
        <div className="flex gap-2 max-w-xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7c6b]" size={16} />
            <Input
              placeholder="도시명, 지역, 태그로 검색..."
              className="pl-10 h-12 bg-white/80 text-[#2d3a2e] border-[#d4c5a9] shadow-sm text-base rounded-xl focus-visible:ring-[#4a7c59]"
              readOnly
            />
          </div>
          <Button size="lg" className="h-12 px-6 bg-[#4a7c59] hover:bg-[#3d6b4a] text-white shadow-sm rounded-xl shrink-0">
            탐색 →
          </Button>
        </div>

        {/* Popular Tags */}
        <div className="flex flex-wrap justify-center gap-2">
          <span className="text-sm text-[#6b7c6b]">📍 인기 태그:</span>
          {popularTags.map((tag) => (
            <Link key={tag} href={`/cities?tag=${tag}`}>
              <Badge
                variant="secondary"
                className="bg-white/60 hover:bg-white text-[#4a7c59] border border-[#d4c5a9] cursor-pointer transition-colors rounded-full"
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
