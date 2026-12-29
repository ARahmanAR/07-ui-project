import { useEffect, useState } from "react"
import Section1 from "./components/section01/Section1"
import Navbar from "./components/section01/Navbar"
import Section2 from "./components/section02/Section2"
import Section3 from "./components/section03/Section3"

const sectionTitles = {
  "section-1": "Target Audience",
  "section-2": "Market Trends",
  "section-3": "Market Opportunity",
}

const App = () => {
  const [activeSectionId, setActiveSectionId] = useState("section-1")

  useEffect(() => {
    const sections = Object.keys(sectionTitles)
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    const observer = new IntersectionObserver(() => {
      const viewportCenter = window.innerHeight / 2
      const active = sections.find((section) => {
        const bounds = section.getBoundingClientRect()
        return bounds.top <= viewportCenter && bounds.bottom > viewportCenter
      })

      if (active) setActiveSectionId(active.id)
    }, { rootMargin: "-45% 0px -45% 0px" })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const users = [
    {
      img: 'https://images.unsplash.com/photo-1624797432677-6f803a98acb3?q=80&w=1286&auto=format&fit=crop',
      intro:'',
      color:'teal',
      tag:'Satisfied',
    },
    {
      img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1286&auto=format&fit=crop',
      intro:'',
      color:'slateblue',
      tag:'Potential'
    },
    {
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1286&auto=format&fit=crop',
      intro:'',
      color:'darkslategray',
      tag:'Loyal'
    },
    {
      img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1286&q=80',
      intro:'',
      color:'saddlebrown',
      tag:'Satisfied'
    },
    {
      img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1286&q=80',
      intro:'',
      color:'maroon',
      tag:'Potential'
    },
    {
      img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1286&q=80',
      intro:'',
      color:'dimgray',
      tag:'Loyal'
    },
    {
      img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1286&q=80',
      intro:'',
      color:'darkolivegreen',
      tag:'Satisfied'
    },
    {
      img: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=1286&q=80',
      intro:'',
      color:'darkslateblue',
      tag:'Potential'
    },
    {
      img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1286&q=80',
      intro:'',
      color:'firebrick',
      tag:'Loyal'
    },
    {
      img: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1286&q=80',
      intro:'',
      color:'darkgreen',
      tag:'Satisfied'
    },
    {
      img: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=1286&q=80',
      intro:'',
      color:'black',
      tag:'Potential'
    },
    {
      img: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=1286&q=80',
      intro:'',
      color:'mediumblue',
      tag:'Loyal'
    },
    {
      img: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?auto=format&fit=crop&w=1286&q=80',
      intro:'',
      color:'darkblue',
      tag:'Satisfied'
    }
  ]
  return (
    <>
      <Navbar sectionTitle={sectionTitles[activeSectionId]} />
      <main>
        <Section1 users={users} />
        <Section2 isActive={activeSectionId === "section-2"} />
        <Section3 isActive={activeSectionId === "section-3"} />
      </main>
    </>
  )
}

export default App