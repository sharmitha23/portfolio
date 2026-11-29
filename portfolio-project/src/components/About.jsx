import { profile } from '../data/profile'
import { Reveal, SectionLabel, SplitLine } from './ui'

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-40">
      <span className="outline-text pointer-events-none absolute -top-6 right-4 select-none font-sans text-[34vw] font-bold leading-none md:right-10 md:text-[22vw]" aria-hidden>
        &
      </span>
      <SectionLabel n="03">About</SectionLabel>

      <div className="relative mt-12 grid gap-14 md:grid-cols-12">
        <h2 className="font-serif text-[11vw] font-light italic leading-[0.95] tracking-tight md:col-span-7 md:text-[5.6vw]">
          <SplitLine text="How it works" />
          <br />
          <span className="not-italic text-ash">&amp; </span>
          <SplitLine text="how it feels." delay={0.2} />
        </h2>

        <div className="space-y-6 text-lg leading-relaxed text-bone/80 md:col-span-5 md:pt-6">
          {profile.about.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}><p>{p}</p></Reveal>
          ))}
        </div>
      </div>

      <Reveal className="mt-20 grid gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-3">
        {[
          ['Studying', profile.education],
          ['Based in', profile.location],
          ['Drawn to', profile.interests.join(' · ')],
        ].map(([k, v]) => (
          <div key={k} className="bg-ink p-6 md:p-8">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ember">{k}</div>
            <div className="mt-3 text-bone/90">{v}</div>
          </div>
        ))}
      </Reveal>
    </section>
  )
}
