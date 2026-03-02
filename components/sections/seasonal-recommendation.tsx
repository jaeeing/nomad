import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, ArrowRight } from "lucide-react";
import Link from "next/link";

const SEASON_CONFIG: Record<
  number,
  { emoji: string; label: string; color: string }
> = {
  3: { emoji: "🌸", label: "봄", color: "from-pink-400 to-rose-400" },
  4: { emoji: "🌸", label: "봄", color: "from-pink-400 to-rose-400" },
  5: { emoji: "🌿", label: "봄", color: "from-green-400 to-emerald-400" },
  6: { emoji: "☀️", label: "여름", color: "from-yellow-400 to-orange-400" },
  7: { emoji: "🌊", label: "여름", color: "from-cyan-400 to-blue-400" },
  8: { emoji: "🌊", label: "여름", color: "from-cyan-400 to-blue-400" },
  9: { emoji: "🍂", label: "가을", color: "from-amber-400 to-orange-400" },
  10: { emoji: "🍁", label: "가을", color: "from-orange-400 to-red-400" },
  11: { emoji: "🍂", label: "가을", color: "from-amber-500 to-yellow-500" },
  12: { emoji: "❄️", label: "겨울", color: "from-blue-400 to-indigo-400" },
  1: { emoji: "❄️", label: "겨울", color: "from-blue-400 to-indigo-400" },
  2: { emoji: "❄️", label: "겨울", color: "from-blue-400 to-indigo-400" },
};

// Hardcoded for month 3 (March) per current date
const currentMonth = 3;
const season = SEASON_CONFIG[currentMonth];

const recommendations = [
  {
    id: "jeonju",
    name: "전주",
    description: "벚꽃 명소와 한옥마을의 조화",
    rating: 4.2,
    gradient: "from-yellow-500 to-amber-600",
    badge: "벚꽃",
  },
  {
    id: "gyeongju",
    name: "경주",
    description: "역사 유적지 + 봄 나들이 명소",
    rating: 4.0,
    gradient: "from-orange-500 to-red-600",
    badge: "역사",
  },
  {
    id: "tongyeong",
    name: "통영",
    description: "남해 바다와 봄 해산물",
    rating: 3.9,
    gradient: "from-teal-500 to-cyan-600",
    badge: "바다",
  },
];

export function SeasonalRecommendation() {
  return (
    <section className="py-12 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">
            {season.emoji} 지금 {currentMonth}월, {season.label}에 가기 좋은
            도시
          </h2>
          <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground" asChild>
            <Link href="/cities/season">
              전체보기 <ArrowRight size={14} />
            </Link>
          </Button>
        </div>

        {/* Horizontal Scroll Cards */}
        <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide">
          {recommendations.map((city) => (
            <Link
              key={city.id}
              href={`/cities/${city.id}`}
              className="snap-start shrink-0"
            >
              <div className="w-44 rounded-xl overflow-hidden border border-border hover:shadow-lg hover:-translate-y-1 transition-all duration-200 bg-card">
                <div
                  className={`h-24 bg-gradient-to-br ${city.gradient} flex items-end p-3`}
                >
                  <div>
                    <p className="text-white font-bold text-lg">{city.name}</p>
                    <Badge className="text-[10px] bg-white/20 text-white border-white/30 hover:bg-white/30">
                      {city.badge}
                    </Badge>
                  </div>
                </div>
                <div className="p-3 space-y-1">
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {city.description}
                  </p>
                  <div className="flex items-center gap-1 text-sm">
                    <Star size={12} className="text-amber-400 fill-amber-400" />
                    <span className="font-semibold">{city.rating}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}

          {/* More card */}
          <Link href="/cities/season" className="snap-start shrink-0">
            <div className="w-44 h-full min-h-[160px] rounded-xl border border-dashed border-border hover:border-emerald-400 hover:bg-emerald-50 transition-colors flex flex-col items-center justify-center gap-2 text-muted-foreground hover:text-emerald-700">
              <ArrowRight size={20} />
              <span className="text-sm font-medium">+ 더보기</span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
