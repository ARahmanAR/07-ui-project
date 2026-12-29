const marketGrowth = [
  { year: "2019", value: 45, height: 28 },
  { year: "2020", value: 58, height: 38 },
  { year: "2021", value: 73, height: 50 },
  { year: "2022", value: 92, height: 62 },
  { year: "2023", value: 116, height: 76 },
  { year: "2024F", value: 147, height: 91 },
  { year: "2025F", value: 186, height: 108 },
  { year: "2026F", value: 236, height: 126 },
  { year: "2027F", value: 300, height: 144 },
]

const MarketGrowthChart = ({ isActive }) => {
  return (
    <figure className="min-w-0" aria-label="E-commerce market growth forecast">
      <figcaption className="mb-5 flex items-center justify-between gap-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Market size · USD billions
        </span>
        <span className="rounded-full bg-slate-950 px-3 py-1.5 text-[10px] font-semibold text-white">
          26.7% CAGR
        </span>
      </figcaption>

      <div className="grid h-56 grid-cols-9 items-end gap-1 border-b border-dashed border-slate-300 px-1 sm:gap-2">
        {marketGrowth.map((point, index) => (
          <div key={point.year} className="flex h-full min-w-0 flex-col items-center justify-end">
            <span className="mb-2 text-[9px] font-medium text-slate-500 sm:text-[10px]">
              {point.value}
            </span>
            <div
              className={`w-full max-w-10 rounded-t-sm bg-slate-950 ${isActive ? "market-bar-enter" : ""}`}
              style={{
                height: `${point.height}px`,
                animationDelay: `${index * 70}ms`,
              }}
            />
            <span className="mt-2 whitespace-nowrap text-[8px] text-slate-500 sm:text-[9px]">
              {point.year}
            </span>
          </div>
        ))}
      </div>
    </figure>
  )
}

export default MarketGrowthChart
