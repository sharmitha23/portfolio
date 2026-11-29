import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero'
import WorkIndex from '../components/WorkIndex'
import DesignGallery from '../components/DesignGallery'
import About from '../components/About'
import Experience from '../components/Experience'
import Skills from '../components/Skills'
import Contact from '../components/Contact'
import { profile } from '../data/profile'

function Marquee() {
  const words = [...profile.roles, 'Creative technology', 'Hackathons', 'Interfaces']
  const row = words.map((w, i) => (
    <span key={i} className="flex items-center gap-10 px-5">
      <span className={i % 2 ? 'font-serif italic' : 'font-sans font-medium uppercase tracking-tight'}>{w}</span>
      <span className="text-ember">✦</span>
    </span>
  ))
  return (
    <div className="overflow-hidden border-y border-line py-5 text-2xl md:text-4xl" aria-hidden>
      <div className="marquee flex w-max">{row}{row}</div>
    </div>
  )
}

export default function Home() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 60)
  }, [hash])

  return (
    <main>
      <Hero />
      <Marquee />
      <WorkIndex />
      <DesignGallery />
      <About />
      <Experience />
      <Skills />
      <Contact />
    </main>
  )
}
