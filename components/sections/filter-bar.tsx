"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LayoutGrid, List, Map, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

const regions = ["전체", "수도권", "강원", "충청", "전라", "경상", "제주"];
const cityTypes = [
  { label: "🌊 해변", value: "beach" },
  { label: "🏙️ 도심", value: "urban" },
  { label: "🌲 자연", value: "nature" },
  { label: "🏯 역사", value: "history" },
  { label: "🎓 대학가", value: "campus" },
];
const costRanges = ["~80만원", "80~120만원", "120~180만원", "180만원~"];
const extraOptions = [
  { label: "코워킹 있음", value: "coworking" },
  { label: "24시 카페", value: "cafe24" },
  { label: "KTX 접근", value: "ktx" },
];

type ViewMode = "grid" | "list" | "map";

export function FilterBar() {
  const [selectedRegion, setSelectedRegion] = useState("전체");
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedCost, setSelectedCost] = useState<string | null>(null);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [showFilters, setShowFilters] = useState(false);

  const toggleType = (value: string) => {
    setSelectedTypes((prev) =>
      prev.includes(value) ? prev.filter((t) => t !== value) : [...prev, value]
    );
  };

  const toggleExtra = (value: string) => {
    setSelectedExtras((prev) =>
      prev.includes(value) ? prev.filter((e) => e !== value) : [...prev, value]
    );
  };

  return (
    <section className="sticky top-16 z-40 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 space-y-3">
        {/* Top row: Sort + View Toggle */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <Select defaultValue="score">
              <SelectTrigger className="w-36 h-8 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="score">종합점수 ▼</SelectItem>
                <SelectItem value="cost">생활비 낮은순</SelectItem>
                <SelectItem value="internet">인터넷 빠른순</SelectItem>
                <SelectItem value="review">최신 리뷰순</SelectItem>
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="gap-1.5"
            >
              <SlidersHorizontal size={14} />
              필터
            </Button>
          </div>

          {/* View Mode */}
          <div className="flex items-center border border-border rounded-md overflow-hidden">
            {(
              [
                { mode: "grid" as ViewMode, icon: <LayoutGrid size={15} />, label: "그리드뷰" },
                { mode: "list" as ViewMode, icon: <List size={15} />, label: "리스트뷰" },
                { mode: "map" as ViewMode, icon: <Map size={15} />, label: "지도뷰" },
              ] as const
            ).map(({ mode, icon, label }) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                aria-label={label}
                className={cn(
                  "p-2 transition-colors",
                  viewMode === mode
                    ? "bg-emerald-600 text-white"
                    : "text-muted-foreground hover:bg-muted"
                )}
              >
                {icon}
              </button>
            ))}
          </div>
        </div>

        {/* Region Tabs */}
        <div className="flex gap-1.5 flex-wrap">
          {regions.map((region) => (
            <button
              key={region}
              onClick={() => setSelectedRegion(region)}
              className={cn(
                "px-3 py-1 text-sm rounded-full border transition-colors",
                selectedRegion === region
                  ? "bg-emerald-600 text-white border-emerald-600"
                  : "border-border text-muted-foreground hover:border-emerald-400 hover:text-emerald-700"
              )}
            >
              {region}
            </button>
          ))}
        </div>

        {/* Expanded Filters */}
        {showFilters && (
          <div className="border-t border-border pt-3 space-y-3">
            {/* City Type */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm text-muted-foreground w-10 shrink-0">유형</span>
              {cityTypes.map((type) => (
                <button
                  key={type.value}
                  onClick={() => toggleType(type.value)}
                  className={cn(
                    "px-3 py-1 text-sm rounded-full border transition-colors",
                    selectedTypes.includes(type.value)
                      ? "bg-emerald-100 text-emerald-800 border-emerald-400"
                      : "border-border text-muted-foreground hover:border-emerald-300"
                  )}
                >
                  {type.label}
                </button>
              ))}
            </div>

            {/* Cost Range */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm text-muted-foreground w-10 shrink-0">비용</span>
              {costRanges.map((cost) => (
                <button
                  key={cost}
                  onClick={() =>
                    setSelectedCost(selectedCost === cost ? null : cost)
                  }
                  className={cn(
                    "px-3 py-1 text-sm rounded-full border transition-colors",
                    selectedCost === cost
                      ? "bg-amber-100 text-amber-800 border-amber-400"
                      : "border-border text-muted-foreground hover:border-amber-300"
                  )}
                >
                  {cost}
                </button>
              ))}
            </div>

            {/* Extra Options */}
            <div className="flex items-center gap-4 flex-wrap">
              <span className="text-sm text-muted-foreground w-10 shrink-0">추가</span>
              {extraOptions.map((opt) => (
                <div key={opt.value} className="flex items-center gap-1.5">
                  <Checkbox
                    id={opt.value}
                    checked={selectedExtras.includes(opt.value)}
                    onCheckedChange={() => toggleExtra(opt.value)}
                  />
                  <Label htmlFor={opt.value} className="text-sm cursor-pointer">
                    {opt.label}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
