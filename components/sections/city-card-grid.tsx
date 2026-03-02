import { CityCard, type CityData } from "./city-card";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

const cities: CityData[] = [
  {
    id: "jeju",
    rank: 1,
    name: "제주",
    region: "제주시",
    rating: 4.8,
    reviewCount: 203,
    costRange: "80~120만원",
    internetSpeed: "450 Mbps",
    weather: "☀️",
    temperature: 18,
    coworkingCount: 12,
    scores: { overall: 4.8, cost: 4.9, internet: 4.1 },
    tags: ["자연", "해변", "조용함"],
    likes: 389,
    dislikes: 12,
    latestReview: "제주 애월 카페 골목은 진짜 노마드 천국임. 뷰도 좋고 WiFi도 빠름",
    currentNomads: 47,
    gradient: "from-cyan-600 to-teal-700",
    isHot: false,
  },
  {
    id: "busan",
    rank: 2,
    name: "부산",
    region: "해운대구",
    rating: 4.3,
    reviewCount: 156,
    costRange: "100~150만원",
    internetSpeed: "520 Mbps",
    weather: "☀️",
    temperature: 14,
    coworkingCount: 28,
    scores: { overall: 4.3, cost: 3.8, internet: 4.5 },
    tags: ["도심", "핫플", "맛집"],
    likes: 267,
    dislikes: 31,
    latestReview: "부산 광안리 근처 카페들 진짜 괜찮음. 콘센트도 많고 WiFi도 안정적",
    currentNomads: 34,
    gradient: "from-indigo-600 to-purple-700",
    isHot: false,
  },
  {
    id: "gangneung",
    rank: 3,
    name: "강릉",
    region: "강원도",
    rating: 4.1,
    reviewCount: 89,
    costRange: "70~100만원",
    internetSpeed: "350 Mbps",
    weather: "🌥️",
    temperature: 10,
    coworkingCount: 5,
    scores: { overall: 4.1, cost: 4.8, internet: 3.5 },
    tags: ["바다", "카페", "힐링"],
    likes: 143,
    dislikes: 22,
    latestReview: "강릉 카페거리 분위기 최고. 조용히 일하기 좋음",
    currentNomads: 19,
    gradient: "from-amber-600 to-orange-700",
  },
  {
    id: "seoul",
    name: "서울",
    region: "강남구",
    rating: 4.2,
    reviewCount: 128,
    costRange: "120~180만원",
    internetSpeed: "580 Mbps",
    weather: "☀️",
    temperature: 12,
    coworkingCount: 47,
    scores: { overall: 4.2, cost: 2.8, internet: 4.9 },
    tags: ["도심형", "카페많음", "KTX"],
    likes: 241,
    dislikes: 18,
    latestReview: "강남 카페들 WiFi 진짜 빠름. 콘센트만 좀 더 많으면...",
    currentNomads: 89,
    gradient: "from-slate-600 to-zinc-700",
    isHot: true,
  },
  {
    id: "jeonju",
    name: "전주",
    region: "전라북도",
    rating: 4.0,
    reviewCount: 64,
    costRange: "60~90만원",
    internetSpeed: "280 Mbps",
    weather: "🌤️",
    temperature: 13,
    coworkingCount: 7,
    scores: { overall: 4.0, cost: 4.9, internet: 3.2 },
    tags: ["역사", "한옥", "맛집"],
    likes: 198,
    dislikes: 9,
    latestReview: "전주 한옥마을 근처 카페에서 일하면 집중 잘 됨",
    currentNomads: 11,
    gradient: "from-yellow-600 to-amber-700",
  },
  {
    id: "sokcho",
    name: "속초",
    region: "강원도",
    rating: 3.9,
    reviewCount: 42,
    costRange: "70~100만원",
    internetSpeed: "300 Mbps",
    weather: "🌥️",
    temperature: 9,
    coworkingCount: 3,
    scores: { overall: 3.9, cost: 4.7, internet: 3.1 },
    tags: ["바다", "자연", "힐링"],
    likes: 112,
    dislikes: 14,
    latestReview: "속초 해변 뷰 카페에서 일하면 효율이 2배",
    currentNomads: 8,
    gradient: "from-sky-600 to-blue-700",
  },
];

export function CityCardGrid() {
  const top3 = cities.filter((c) => c.rank && c.rank <= 3);
  const rest = cities.filter((c) => !c.rank || c.rank > 3);

  return (
    <div className="space-y-6">
      {/* TOP 3 label */}
      <div className="flex items-center gap-3">
        <span className="text-lg font-bold">🏆 TOP 3 추천 도시</span>
        <span className="text-sm text-muted-foreground">
          종합 점수 기준
        </span>
      </div>

      {/* TOP 3 Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {top3.map((city) => (
          <CityCard key={city.id} city={city} featured />
        ))}
      </div>

      {/* More cities label */}
      <div className="flex items-center gap-3 pt-2">
        <span className="text-lg font-bold">📍 더 많은 도시</span>
        <span className="text-sm text-muted-foreground">인기 급상승</span>
      </div>

      {/* Rest of cities */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {rest.map((city) => (
          <CityCard key={city.id} city={city} />
        ))}
      </div>

      {/* Load More */}
      <div className="flex justify-center pt-4">
        <Button variant="outline" size="lg" className="gap-2 w-full sm:w-auto">
          <ChevronDown size={16} />
          도시 더 보기
        </Button>
      </div>
    </div>
  );
}
