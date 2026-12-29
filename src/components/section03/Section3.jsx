import { ArrowRight, ArrowUpRight, ShoppingCart } from "lucide-react"

const Section3 = ({ isActive }) => {
  return (
    <section id="section-3" className="min-h-screen w-full bg-white">
      <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-6 pb-12 pt-24 sm:px-10 lg:grid-cols-2 lg:px-18">
        <div className="flex flex-col items-start">
          <h2 className="text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">
            The{" "}
            <span className={`rounded-lg px-2 ${isActive ? "highlight-text-enter" : ""}`}>
              opportunity
            </span>
          </h2>
          <p className="mt-6 max-w-lg text-sm leading-6 text-slate-600">
            A fast-growing digital economy creates room for accessible,
            trusted financial products built around the needs of modern
            businesses.
          </p>
          <p className="mt-4 max-w-lg text-sm leading-6 text-slate-600">
            By bringing payments, credit and merchant tools together, we can
            help small businesses grow with confidence.
          </p>

          <div className="mt-9 flex items-center gap-3" aria-hidden="true">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-950 text-white">
              <ArrowUpRight size={20} />
            </span>
            <span className="h-px w-12 bg-slate-300" />
            <ArrowRight className="text-slate-500" size={18} />
          </div>
        </div>

        <div className="relative mx-auto h-[400px] w-full max-w-xl sm:h-[460px]">
          <img
            className="absolute inset-0 h-full w-full rounded-3xl object-cover"
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=85"
            alt="Mountain peaks beneath a wide open sky"
          />
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />

          <div className="absolute right-0 top-5 w-40 rounded-3xl bg-lime-300 p-5 text-slate-950 shadow-lg sm:w-48">
            <ShoppingCart size={25} strokeWidth={1.7} />
            <p className="mt-5 text-sm font-semibold leading-5">
              Retail is moving from stores to digital
            </p>
          </div>

          <div className="absolute bottom-5 left-0 w-40 rounded-3xl bg-blue-600 p-5 text-white shadow-lg sm:w-48">
            <ArrowUpRight size={25} strokeWidth={1.7} />
            <p className="mt-5 text-sm font-semibold leading-5">
              A fast-growing market for small businesses
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Section3
