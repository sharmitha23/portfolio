import { skills } from '../data/skills'
import { Reveal, SectionLabel } from './ui'

function Side({ side, title, titleClass }) {
  return (
    <div className={`relative p-6 md:p-12 ${side === 'code' ? 'md:text-right' : ''}`}>
      <div className={`text-[18vw] leading-[0.8] md:text-[8vw] ${titleClass}`}>{title}</div>
      <div className="mt-10 space-y-10">
        {skills.filter((g) => g.side === side).map((g, gi) => (
          <Reveal key={g.group} delay={gi * 0.06}>
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ember">{g.group}</div>
            <ul className={`mt-3 flex flex-wrap gap-x-1 gap-y-1 text-2xl md:text-3xl ${side === 'code' ? 'md:justify-end' : ''}`}>
              {g.items.map((s, i) => (
                <li key={s} className="text-bone/60 transition hover:text-bone">
                  <span className={side === 'code' ? 'font-sans tracking-tight' : 'font-serif italic'}>{s}</span>
                  {i < g.items.length - 1 && <span className="mx-2 text-line">/</span>}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-[1600px] px-5 pb-28 md:px-10 md:pb-36">
      <SectionLabel n="05">Skills &amp; Tools</SectionLabel>
      <div className="relative mt-10 grid border border-line md:grid-cols-2">
        <span className="absolute left-1/2 top-1/2 z-10 hidden h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-line bg-ink font-serif text-3xl italic text-ember md:grid">&amp;</span>
        <div className="border-b border-line md:border-b-0 md:border-r">
          <Side side="code" title="Code" titleClass="font-sans font-bold uppercase tracking-[-0.06em] outline-text" />
        </div>
        <Side side="design" title="Design" titleClass="chrome font-serif font-light italic tracking-tight" />
      </div>
    </section>
  )
}
