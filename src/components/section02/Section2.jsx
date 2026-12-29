import { ArrowUpRight } from "lucide-react"
import MarketGrowthChart from "./MarketGrowthChart"

const Section2 = ({ isActive }) => {
  return (
    <section id="section-2" className="min-h-screen w-full bg-white">
      <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-6 pb-12 pt-24 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:px-18">
        <div>
          <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">
            E-commerce is set to exceed{" "}
            <span className={`rounded-lg px-2 ${isActive ? "highlight-text-enter" : ""}`}>
              $300B
            </span>{" "}
            by 2027
          </h2>
          <p className="mt-5 max-w-md text-sm leading-6 text-slate-600">
            India&apos;s digital commerce market is expanding fast, creating
            new opportunities for merchants and the customers they serve.
          </p>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            <div className="relative min-h-40 rounded-2xl bg-blue-600 p-5 text-white">
              <ArrowUpRight className="absolute right-4 top-4" size={20} />
              <p className={`mt-7 text-3xl font-bold ${isActive ? "metric-value-enter" : ""}`}>
                26.7%
              </p>
              <p className="mt-2 text-sm leading-5 text-blue-100">
                Expected annual growth in digital commerce
              </p>
            </div>
            <div className="relative min-h-40 rounded-2xl bg-lime-300 p-5 text-slate-950">
              <ArrowUpRight className="absolute right-4 top-4" size={20} />
              <p className={`mt-7 text-3xl font-bold ${isActive ? "metric-value-enter" : ""}`}>
                25%
              </p>
              <p className="mt-2 text-sm leading-5 text-slate-700">
                E-commerce share of organized retail
              </p>
            </div>
          </div>
        </div>

        <MarketGrowthChart isActive={isActive} />
      </div>
    </section>
  )
}

export default Section2
