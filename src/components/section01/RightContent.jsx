import { useEffect, useRef } from "react"
import RightCard from "./RightCard"

const RightContent = (props) => {
  const carouselRef = useRef(null)

  // Advanced autoplay animation: advance cards and loop automatically without pointer or keyboard input.
  useEffect(() => {
    const carousel = carouselRef.current
    if (!carousel || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const interval = window.setInterval(() => {
      if (document.hidden) return

      const firstCard = carousel.firstElementChild
      if (!firstCard) return

      const gap = parseFloat(window.getComputedStyle(carousel).columnGap) || 0
      const step = firstCard.getBoundingClientRect().width + gap
      const maxScroll = carousel.scrollWidth - carousel.clientWidth
      const nextScroll = Math.min(carousel.scrollLeft + step, maxScroll)

      carousel.scrollTo({
        left: carousel.scrollLeft >= maxScroll - 1 ? 0 : nextScroll,
        behavior: "smooth",
      })
    }, 3500)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <div
        id='right-content'
        ref={carouselRef}
        role="region"
        aria-label="Customer cards"
        aria-live="off"
        className="flex h-[42vh] min-h-72 max-h-[30rem] w-full flex-nowrap gap-4 overflow-x-auto overflow-y-hidden rounded-4xl p-2 sm:h-[48vh] sm:gap-6 sm:p-4 lg:h-[78vh] lg:max-h-none lg:w-auto lg:gap-10 lg:p-6"
    >
        {props.users.map((user, index) => (
            <RightCard key={index} id={index} user={user} />
        ))}

    </div>
  )
}

export default RightContent