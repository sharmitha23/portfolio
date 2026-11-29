import { profile, isTodo } from '../data/profile'
import { Arrow, SectionLabel } from './ui'

function Letters({ text }) {
  return (
    <span aria-label={text} className="inline-flex">
      {[...text].map((c, i) => (
        <span key={i} aria-hidden className="inline-block transition-transform duration-300 ease-out hover:-translate-y-[0.12em] hover:text-ember">
          {c === ' ' ? ' ' : c}
        </span>
      ))}
    </span>
  )
}

export default function Contact() {
  const { email, linkedin, github, resume, other } = profile.links
  const links = [
    linkedin && { label: 'LinkedIn', href: linkedin },
    github && { label: 'GitHub', href: github },
    resume && { label: 'Résumé', href: resume },
    ...other,
  ].filter(Boolean)

  return (
    <section id="contact" className="relative overflow-hidden border-t border-line">
      <div className="pointer-events-none absolute -bottom-[40%] left-1/2 h-[80vw] w-[80vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,90,43,.18),transparent_60%)]" />
      <div className="relative mx-auto max-w-[1600px] px-5 pb-10 pt-28 md:px-10 md:pt-40">
        <SectionLabel n="06">Contact</SectionLabel>
        <h2 className="mt-8 font-serif text-[17vw] font-light italic leading-[0.82] tracking-[-0.04em] md:text-[11vw]">
          <Letters text="Let’s build" />
          <br />
          <span className="font-sans text-[0.8em] font-bold not-italic uppercase tracking-[-0.06em]"><Letters text="something." /></span>
        </h2>

        <div className="mt-16 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash">Email</div>
            {isTodo(email) ? (
              <span className="todo mt-3">{email}</span>
            ) : (
              <a href={`mailto:${email}`} data-cursor="Write" className="group mt-2 inline-flex items-center gap-3 break-all text-3xl tracking-tight md:text-5xl">
                <span className="border-b border-bone/30 group-hover:border-ember">{email}</span>
                <Arrow className="text-ember transition group-hover:rotate-45" />
              </a>
            )}
          </div>
          <ul className="flex flex-col md:col-span-4 md:col-start-9">
            {links.map((l) => (
              <li key={l.label} className="border-b border-line">
                <a href={l.href} target="_blank" rel="noreferrer" className="group flex items-center justify-between py-4 text-xl">
                  {l.label}
                  <Arrow className="text-ash transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ember" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <footer className="mt-28 flex flex-col justify-between gap-3 border-t border-line pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-ash md:flex-row">
          <span>© {new Date().getFullYear()} {profile.firstName} {profile.lastName}</span>
          <span>Designed &amp; built by {profile.firstName} — React · Three.js</span>
          <a href="#top" className="hover:text-bone">Back to top ↑</a>
        </footer>
      </div>
    </section>
  )
}
