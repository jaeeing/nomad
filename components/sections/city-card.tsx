"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Bookmark, ThumbsUp, ThumbsDown, Star, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CityData {
  id: string;
  rank?: number;
  name: string;
  region: string;
  rating: number;
  reviewCount: number;
  costRange: string;
  internetSpeed: string;
  weather: string;
  temperature: number;
  coworkingCount: number;
  scores: {
    overall: number;
    cost: number;
    internet: number;
  };
  tags: string[];
  likes: number;
  dislikes: number;
  latestReview?: string;
  currentNomads?: number;
  gradient: string;
  isHot?: boolean;
}

function ScoreBar({
  label,
  score,
  max = 5,
}: {
  label: string;
  score: number;
  max?: number;
}) {
  const pct = (score / max) * 100;
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="w-14 text-muted-foreground shrink-0">{label}</span>
      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-emerald-500 rounded-full"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="w-6 text-right font-medium tabular-nums">{score}</span>
    </div>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="text-amber-400 text-sm" aria-label={`별점 ${rating}점`}>
      {"★".repeat(Math.floor(rating))}
      {"☆".repeat(5 - Math.floor(rating))}
    </span>
  );
}

export function CityCard({
  city,
  featured = false,
}: {
  city: CityData;
  featured?: boolean;
}) {
  return (
    <Link href={`/cities/${city.id}`}>
      <article
        className={cn(
          "group relative bg-card rounded-2xl border border-border overflow-hidden",
          "hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer",
          featured && "ring-2 ring-emerald-400/60"
        )}
      >
        {/* Image area */}
        <div
          className={cn(
            "relative h-48 bg-gradient-to-br",
            city.gradient,
            "overflow-hidden"
          )}
        >
          {/* Rank badge */}
          {city.rank && city.rank <= 3 && (
            <div
              className={cn(
                "absolute top-3 left-3 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white shadow-md",
                city.rank === 1
                  ? "bg-amber-500"
                  : city.rank === 2
                  ? "bg-zinc-400"
                  : "bg-amber-700"
              )}
            >
              #{city.rank}
            </div>
          )}

          {/* Hot badge */}
          {city.isHot && (
            <Badge className="absolute top-3 right-3 bg-red-500 text-white border-0 text-xs">
              🔥 급상승
            </Badge>
          )}

          {/* City name overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4">
            <h2 className="text-white font-bold text-xl">{city.name}</h2>
            <p className="text-white/80 text-sm">{city.region}</p>
          </div>

          {/* Hover overlay */}
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <ArrowUpRight className="text-white drop-shadow" size={20} />
          </div>
        </div>

        {/* Body */}
        <div className="p-4 space-y-3">
          {/* Rating */}
          <div className="flex items-center gap-2">
            <StarRating rating={city.rating} />
            <span className="text-sm font-semibold">{city.rating}</span>
            <span className="text-sm text-muted-foreground">
              · {city.reviewCount}개
            </span>
          </div>

          {/* Info row */}
          <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-sm">
            <span className="text-muted-foreground">
              💵 {city.costRange}
            </span>
            <span className="text-muted-foreground">
              {city.weather} {city.temperature}°
            </span>
            <span className="text-muted-foreground">
              📡 {city.internetSpeed}
            </span>
            <span className="text-muted-foreground">
              🏢 코워킹 {city.coworkingCount}곳
            </span>
          </div>

          {/* Score bars */}
          <div className="space-y-1 pt-1">
            <ScoreBar label="종합" score={city.scores.overall} />
            <ScoreBar label="비용" score={city.scores.cost} />
            <ScoreBar label="인터넷" score={city.scores.internet} />
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1">
            {city.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="text-xs px-2 py-0.5"
              >
                #{tag}
              </Badge>
            ))}
          </div>

          {/* Hover extra info */}
          {(city.latestReview || city.currentNomads) && (
            <div className="hidden group-hover:block border-t border-border pt-3 space-y-2 text-sm text-muted-foreground">
              {city.latestReview && (
                <p className="line-clamp-2 italic">
                  &ldquo;{city.latestReview}&rdquo;
                </p>
              )}
              {city.currentNomads && (
                <p>👥 지금 이 도시에 {city.currentNomads}명</p>
              )}
            </div>
          )}

          {/* Footer: likes + bookmark */}
          <div className="flex items-center justify-between pt-1 border-t border-border">
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1 hover:text-emerald-600 cursor-pointer">
                <ThumbsUp size={14} />
                {city.likes}
              </span>
              <span className="flex items-center gap-1 hover:text-red-500 cursor-pointer">
                <ThumbsDown size={14} />
                {city.dislikes}
              </span>
            </div>
            <button
              onClick={(e) => e.preventDefault()}
              aria-label="북마크"
              className="text-muted-foreground hover:text-emerald-600 transition-colors"
            >
              <Bookmark size={16} />
            </button>
          </div>
        </div>
      </article>
    </Link>
  );
}
