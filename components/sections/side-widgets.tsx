import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";

const travelingNomads = [
  { initial: "J", city: "제주" },
  { initial: "S", city: "부산" },
  { initial: "M", city: "강릉" },
  { initial: "K", city: "서울" },
  { initial: "P", city: "전주" },
  { initial: "L", city: "속초" },
  { initial: "H", city: "대전" },
  { initial: "Y", city: "경주" },
  { initial: "C", city: "통영" },
  { initial: "W", city: "여수" },
];
const totalNomads = 21;

const meetups = [
  {
    city: "제주",
    dayOfWeek: "토",
    date: "3월 7일",
    count: 4,
    color: "bg-cyan-50 text-cyan-700 border-cyan-200",
  },
  {
    city: "서울",
    dayOfWeek: "일",
    date: "3월 8일",
    count: 12,
    color: "bg-slate-50 text-slate-700 border-slate-200",
  },
  {
    city: "부산",
    dayOfWeek: "토",
    date: "3월 7일",
    count: 7,
    color: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
];

const newMembers = [
  { handle: "jaeeing", role: "개발자", city: "제주", initial: "J" },
  { handle: "sunhee", role: "디자이너", city: "부산", initial: "S" },
  { handle: "minjun", role: "마케터", city: "강릉", initial: "M" },
];

const popularReview = {
  content: "제주 애월 카페 골목은 진짜 노마드 천국임. 뷰도 좋고 WiFi도 빠르고 조용하고...",
  rating: 5,
  author: "@nomad_kim",
  city: "제주",
};

export function SideWidgets() {
  return (
    <aside className="space-y-4 lg:w-72 shrink-0">
      {/* Traveling Nomads */}
      <div className="bg-card border border-border rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-sm flex items-center gap-1.5">
            ✈️ 지금 이동 중인 노마드
          </h3>
          <Badge variant="secondary" className="text-xs">
            {totalNomads}명
          </Badge>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {travelingNomads.map((nomad, i) => (
            <Avatar
              key={i}
              className="w-8 h-8 ring-2 ring-white"
              title={nomad.city}
            >
              <AvatarFallback className="text-xs bg-emerald-100 text-emerald-700">
                {nomad.initial}
              </AvatarFallback>
            </Avatar>
          ))}
          <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs text-muted-foreground ring-2 ring-white">
            +{totalNomads - travelingNomads.length}
          </div>
        </div>
      </div>

      {/* This week's meetups */}
      <div className="bg-card border border-border rounded-2xl p-4 space-y-3">
        <h3 className="font-semibold text-sm flex items-center gap-1.5">
          🗓️ 이번 주 밋업
          <Badge variant="secondary" className="text-xs">
            {meetups.length}건
          </Badge>
        </h3>

        <div className="space-y-2">
          {meetups.map((meetup, i) => (
            <div
              key={i}
              className={`flex items-center justify-between p-2.5 rounded-lg border ${meetup.color}`}
            >
              <div className="flex items-center gap-2">
                <MapPin size={13} />
                <span className="text-sm font-medium">{meetup.city}</span>
                <span className="text-xs opacity-75">
                  {meetup.dayOfWeek} {meetup.date}
                </span>
              </div>
              <span className="text-xs font-semibold">{meetup.count}명</span>
            </div>
          ))}
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="w-full text-xs text-muted-foreground gap-1"
          asChild
        >
          <Link href="/community/meetup">
            밋업 더보기 <ArrowRight size={12} />
          </Link>
        </Button>
      </div>

      {/* New members */}
      <div className="bg-card border border-border rounded-2xl p-4 space-y-3">
        <h3 className="font-semibold text-sm">
          👋 새로 가입한 노마드
        </h3>

        <div className="space-y-2.5">
          {newMembers.map((member) => (
            <div key={member.handle} className="flex items-center gap-2.5">
              <Avatar className="w-8 h-8 shrink-0">
                <AvatarFallback className="text-xs bg-emerald-100 text-emerald-700">
                  {member.initial}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <p className="text-sm font-medium truncate">@{member.handle}</p>
                <p className="text-xs text-muted-foreground">
                  {member.role} · {member.city}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Review */}
      <div className="bg-card border border-border rounded-2xl p-4 space-y-3">
        <h3 className="font-semibold text-sm">🔥 오늘의 인기 리뷰</h3>

        <div className="space-y-2">
          <div className="flex items-center gap-1 text-amber-400 text-sm">
            {"★".repeat(popularReview.rating)}
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
            &ldquo;{popularReview.content}&rdquo;
          </p>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{popularReview.author}</span>
            <Badge variant="secondary" className="text-xs">
              {popularReview.city}
            </Badge>
          </div>
        </div>
      </div>
    </aside>
  );
}
