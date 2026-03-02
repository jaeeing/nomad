"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Scale, ArrowRight } from "lucide-react";

const cityOptions = [
  "서울",
  "부산",
  "제주",
  "강릉",
  "전주",
  "속초",
  "대전",
  "경주",
  "통영",
  "여수",
];

export function CityCompareCta() {
  const [cityA, setCityA] = useState("");
  const [cityB, setCityB] = useState("");

  const canCompare = cityA && cityB && cityA !== cityB;

  return (
    <section className="py-12 bg-gradient-to-r from-emerald-50 to-teal-50 border-y border-emerald-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-6 max-w-2xl mx-auto">
          {/* Header */}
          <div className="space-y-2">
            <div className="flex items-center justify-center gap-2 text-emerald-600">
              <Scale size={20} />
              <span className="text-sm font-semibold uppercase tracking-wide">
                도시 비교
              </span>
            </div>
            <h2 className="text-2xl font-bold">
              도시 고민 중이세요?
              <br />
              나란히 비교해보세요
            </h2>
            <p className="text-muted-foreground text-sm">
              생활비, 인터넷, 코워킹 환경을 한눈에 비교할 수 있어요
            </p>
          </div>

          {/* Compare selectors */}
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Select onValueChange={setCityA}>
              <SelectTrigger className="h-12 flex-1 bg-white text-base">
                <SelectValue placeholder="첫 번째 도시 선택..." />
              </SelectTrigger>
              <SelectContent>
                {cityOptions
                  .filter((c) => c !== cityB)
                  .map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>

            <div className="text-xl font-bold text-muted-foreground shrink-0 bg-white rounded-full w-10 h-10 flex items-center justify-center border border-border shadow-sm">
              VS
            </div>

            <Select onValueChange={setCityB}>
              <SelectTrigger className="h-12 flex-1 bg-white text-base">
                <SelectValue placeholder="두 번째 도시 선택..." />
              </SelectTrigger>
              <SelectContent>
                {cityOptions
                  .filter((c) => c !== cityA)
                  .map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>

          <Button
            size="lg"
            className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8"
            disabled={!canCompare}
          >
            비교하기
            <ArrowRight size={16} />
          </Button>

          {canCompare && (
            <p className="text-xs text-muted-foreground">
              도시 비교 기능은 곧 오픈 예정입니다 🚀
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
