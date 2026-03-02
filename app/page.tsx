import { HeroSection } from "@/components/sections/hero-section";
import { StatsBar } from "@/components/sections/stats-bar";
import { FilterBar } from "@/components/sections/filter-bar";
import { CityCardGrid } from "@/components/sections/city-card-grid";
import { SideWidgets } from "@/components/sections/side-widgets";
import { SeasonalRecommendation } from "@/components/sections/seasonal-recommendation";
import { CityCompareCta } from "@/components/sections/city-compare-cta";
import { CommunityCta } from "@/components/sections/community-cta";

export default function HomePage() {
  return (
    <>
      {/* F-02: Hero Section */}
      <HeroSection />

      {/* F-03: Stats Bar */}
      <StatsBar />

      {/* F-04: Filter Bar */}
      <FilterBar />

      {/* F-05 + F-06: Card Grid + Side Widgets */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* City Card Grid — takes remaining width */}
          <div className="flex-1 min-w-0">
            <CityCardGrid />
          </div>

          {/* Side Widgets — fixed width sidebar */}
          <SideWidgets />
        </div>
      </section>

      {/* F-07: Seasonal Recommendation */}
      <SeasonalRecommendation />

      {/* F-08: City Compare CTA */}
      <CityCompareCta />

      {/* F-09: Community CTA Banner */}
      <CommunityCta />
    </>
  );
}
