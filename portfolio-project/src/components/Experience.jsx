import { Link } from 'react-router-dom'
import { experience, certifications } from '../data/experience'
import { Fill, Reveal, SectionLabel } from './ui'

const kindColor = { internship: '#ff5a2b', hackathon: '#c6f24e', community: '#9db4ff', collaboration: '#ece8df' }

function ItemLink({ link }) {
  if (!link) return null
  const cls = 'mt-4 inline-block border-b border-bone/30 pb-0.5 font-mono text-[11px] uppercase tracking-widest hover:border-ember hover:text-ember'
  return link.href.startsWith('/') ? <Link to={link.href} className={cls}>{link.label} →</Link> : <a href={link.href} className={cls}>{link.label} →</a>
}

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-36">
      <SectionLabel n="04">Experience &amp; Hackathons</SectionLabel>
      <h2 className="mt-6 font-sans text-[13vw] font-bold uppercase leading-[0.85] tracking-[-0.05em] md:text-[7vw]">
        The <span className="font-serif font-light lowercase italic">ledger</span>
      </h2>

      <ol className="mt-16 border-t border-line">
        {experience.map((e, i) => (
          <Reveal as="li" key={i} className="group relative grid gap-4 border-b border-line py-10 md:grid-cols-12 md:gap-8">
            <span className="absolute left-0 top-0 h-px w-0 transition-all duration-700 group-hover:w-full" style={{ background: kindColor[e.kind] }} />
            <div className="font-mono text-[11px] uppercase tracking-widest text-ash md:col-span-2">
              <Fill>{e.date}</Fill>
              <div className="mt-2 flex items-center gap-2" style={{ color: kindColor[e.kind] }}>
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: kindColor[e.kind] }} />{e.kind}
              </div>
            </div>
            <div className="md:col-span-4">
              <h3 className="font-serif text-3xl italic leading-tight md:text-4xl"><Fill>{e.org}</Fill></h3>
              <div className="mt-1 text-sm text-bone/70">{e.role}</div>
            </div>
            <div className="text-bone/80 md:col-span-6">
              <p><Fill>{e.summary}</Fill></p>
              {e.points.length > 0 && (
                <ul className="mt-3 space-y-1.5 text-sm text-bone/70">
                  {e.points.map((p) => <li key={p} className="flex gap-3"><span className="text-ember">—</span>{p}</li>)}
                </ul>
              )}
              {e.learned && <p className="mt-3 text-sm"><span className="font-mono text-[10px] uppercase tracking-widest text-ash">Outcome · </span><Fill>{e.learned}</Fill></p>}
              <ItemLink link={e.link} />
            </div>
          </Reveal>
        ))}
      </ol>

      <Reveal className="mt-16">
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash">Certifications</div>
        <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
          {certifications.map((c) => <li key={c} className="text-bone/80"><span className="mr-2 text-ember">✦</span>{c}</li>)}
        </ul>
      </Reveal>
    </section>
  )
}
