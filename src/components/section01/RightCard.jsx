import RightCardContent from "./RightCardContent"

const RightCard = (props) => {
  return (
    <div className="group relative h-full w-[78vw] max-w-80 shrink-0 overflow-hidden rounded-4xl sm:w-80">
        <img
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            src={props.user.img}
            alt="img"
        />
        <RightCardContent id={props.id} user={props.user} />
    </div>
  )
}

export default RightCard