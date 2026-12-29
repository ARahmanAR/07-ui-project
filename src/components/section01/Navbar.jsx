const Navbar = ({ sectionTitle }) => {
  return (
    <header className="fixed left-0 top-0 z-50 flex w-full items-center justify-between gap-2 bg-white/90 px-2 py-3 backdrop-blur-md sm:px-6 sm:py-4 lg:px-18">
      <h4 className="whitespace-nowrap rounded-full bg-black px-3 py-2 text-[9px] font-semibold uppercase text-white sm:px-6 sm:text-xs lg:text-sm">
        <span key={sectionTitle} className="nav-section-enter block">
          {sectionTitle}
        </span>
      </h4>
      <span className="whitespace-nowrap rounded-full bg-gray-200 px-3 py-2 text-[9px] uppercase tracking-wide text-slate-700 sm:px-6 sm:text-xs lg:text-sm">
        Digital Banking Platform
      </span>
    </header>
  )
}

export default Navbar