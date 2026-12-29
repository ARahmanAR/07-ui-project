import Page1Content from "./Page1Content"

const Section1 = (props) => {

  return (
    <div id="section-1" className="min-h-screen w-full">
        <Page1Content users={props.users} />
    </div>
  )
}

export default Section1