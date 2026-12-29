import LeftContent from "./LeftContent"
import RightContent from "./RightContent"

const Page1Content = (props) => {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col items-stretch gap-5 px-4 pb-6 pt-24 sm:gap-7 sm:px-8 lg:grid lg:h-screen lg:min-h-0 lg:grid-cols-[0.75fr_1.25fr] lg:items-center lg:gap-10 lg:px-18 lg:pb-12 lg:pt-20">
        <LeftContent />
        <RightContent users={props.users}/>
    </div>
  )
}

export default Page1Content