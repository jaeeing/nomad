const stats = [
  { icon: "🏙️", label: "등록 도시", value: "48", unit: "개" },
  { icon: "✍️", label: "누적 리뷰", value: "3,241", unit: "개" },
  { icon: "👥", label: "활동 노마드", value: "891", unit: "명" },
];

export function StatsBar() {
  return (
    <section className="bg-emerald-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x sm:divide-emerald-500">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center space-y-1 sm:px-8">
              <div className="text-2xl">{stat.icon}</div>
              <div className="text-sm text-emerald-200">{stat.label}</div>
              <div className="text-3xl font-bold tabular-nums">
                {stat.value}
                <span className="text-lg font-normal text-emerald-200 ml-1">
                  {stat.unit}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
