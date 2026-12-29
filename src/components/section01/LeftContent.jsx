import Arrow from "./Arrow"
import HeroText from "./HeroText"

const LeftContent = () => {
  return (
    <div className="flex w-full flex-col justify-center gap-3 lg:h-full lg:justify-between">
      <HeroText />
      <div className="hidden lg:block">
        <Arrow />
      </div>
    </div>
  )
}

export default LeftContent