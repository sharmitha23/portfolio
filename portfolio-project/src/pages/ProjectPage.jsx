import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { projects, typeMeta, statusMeta } from '../data/projects'
import { Arrow, Cover, Fill, Reveal, SmartImage, realLink } from '../components/ui'
import NotFound from './NotFound'

const ease = [0.16, 1, 0.3, 1]

// Section labels differ per type; the information structure stays the same.
const labels = {
  hackathon: ['Brief', 'What we built', 'My part', 'Outcome'],
  uiux: ['Problem', 'The system', 'My role', 'Notes'],
  software: ['Purpose', 'Capabilities', 'Contribution', 'Notes'],
  experimental: ['Question', 'The experiment', 'Built by', 'Notes'],
}

/* ───────── Headers: one per type ───────── */

function HackathonHeader({ p, a }) {
  return (
    <header className="relative overflow-hidden pt-32">
      <div className="h-3 w-full" style={{ background: `repeating-linear-gradient(-45deg, ${a} 0 14px, transparent 14px 28px)` }} />
      <div className="mx-auto max-w-[1600px] px-5 pt-14 md:px-10">
        <div className="font-mono text-xs uppercase tracking-[0.3em]" style={{ color: a }}><Fill>{p.event}</Fill></div>
        <motion.h1 initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 1, ease }}
          className="mt-4 font-sans text-[20vw] font-bold uppercase leading-[0.8] tracking-[-0.06em] md:text-[13vw]">{p.title}</motion.h1>
        <p className="mt-6 max-w-2xl font-serif text-3xl italic text-bone/80 md:text-4xl">{p.tagline}</p>
      </div>
    </header>
  )
}

function UiuxHeader({ p, a }) {
  return (
    <header className="pt-32">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="font-mono text-xs uppercase tracking-[0.3em]" style={{ color: a }}>Case study · {p.team}</div>
        <motion.h1 initial={{ opacity: 0, filter: 'blur(12px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} transition={{ duration: 1.2 }}
          className="mt-4 font-serif text-[18vw] font-light italic leading-[0.85] tracking-[-0.04em] md:text-[11vw]">{p.title}</motion.h1>
        <p className="mt-4 max-w-2xl text-xl text-bone/70">{p.tagline}</p>
      </div>
      {p.design && (
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2, delay: 0.3, ease }} className="mt-14 flex h-28 origin-left md:h-40">
          {p.design.palette.map((c) => (
            <div key={c} className="group relative flex-1 transition-all duration-500 hover:flex-[2]" style={{ background: c }}>
              <span className="absolute bottom-3 left-3 font-mono text-[10px] text-white mix-blend-difference">{c}</span>
            </div>
          ))}
        </motion.div>
      )}
    </header>
  )
}

function SoftwareHeader({ p }) {
  return (
    <header className="pt-32">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="flex flex-wrap justify-between gap-2 border-y border-line py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ash">
          <span>Spec sheet — {p.slug}</span>
          <span>{p.stack.filter((s) => !s.startsWith('TODO')).length} technologies</span>
        </div>
        <motion.h1 initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease }}
          className="mt-10 font-sans text-[15vw] font-medium leading-[0.85] tracking-[-0.05em] md:text-[9vw]">{p.title}</motion.h1>
        <p className="mt-4 font-mono text-sm text-ash">// {p.tagline}</p>
      </div>
    </header>
  )
}

function ExperimentalHeader({ p, a }) {
  const n = projects.filter((x) => x.type === 'experimental').indexOf(p) + 1
  return (
    <header className="relative pt-32 [background-image:radial-gradient(rgba(236,232,223,.12)_1px,transparent_1px)] [background-size:22px_22px]">
      <div className="mx-auto max-w-[1600px] px-5 pb-6 md:px-10">
        <div className="font-mono text-xs uppercase tracking-[0.3em]" style={{ color: a }}>EXP-{String(n).padStart(2, '0')} · lab notes</div>
        <h1 className="mt-6 flex flex-wrap font-sans text-[16vw] font-bold uppercase leading-[0.85] tracking-[-0.04em] md:text-[10vw]" aria-label={p.title}>
          {[...p.title].map((c, i) => (
            <motion.span key={i} aria-hidden className="inline-block hover:text-[var(--a)]" style={{ '--a': a }}
              initial={{ rotate: (i % 3 - 1) * 25, y: 60, opacity: 0 }} animate={{ rotate: (i % 4 - 1.5) * 3, y: 0, opacity: 1 }}
              whileHover={{ rotate: 0, y: -10 }} transition={{ type: 'spring', stiffness: 200, damping: 14, delay: i * 0.03 }}>
              {c === ' ' ? ' ' : c}
            </motion.span>
          ))}
        </h1>
        <p className="mt-4 font-serif text-3xl italic text-bone/80">{p.tagline}</p>
      </div>
    </header>
  )
}

const headers = { hackathon: HackathonHeader, uiux: UiuxHeader, software: SoftwareHeader, experimental: ExperimentalHeader }

/* ───────── Shared body ───────── */

function List({ items, a }) {
  return (
    <ul className="space-y-3">
      {items.map((x, i) => (
        <li key={i} className="flex gap-4 text-lg text-bone/85">
          <span className="font-mono text-xs leading-7" style={{ color: a }}>{String(i + 1).padStart(2, '0')}</span>
          <Fill>{x}</Fill>
        </li>
      ))}
    </ul>
  )
}

function Stack({ p, a }) {
  if (p.type === 'software')
    return (
      <div className="flex flex-wrap items-center gap-y-3">
        {p.stack.map((s, i) => (
          <span key={s} className="flex items-center">
            <span className="rounded-sm border border-line bg-ink-3 px-3 py-2 font-mono text-xs"><Fill>{s}</Fill></span>
            {i < p.stack.length - 1 && <span className="h-px w-6" style={{ background: a }} />}
          </span>
        ))}
      </div>
    )
  return (
    <ul className="flex flex-wrap gap-2">
      {p.stack.map((s) => <li key={s} className="rounded-full border border-line px-3 py-1.5 font-mono text-xs"><Fill>{s}</Fill></li>)}
    </ul>
  )
}

function Block({ n, label, children, a }) {
  return (
    <Reveal className="grid gap-4 border-t border-line py-12 md:grid-cols-12">
      <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ash md:col-span-3">
        <span style={{ color: a }}>0{n}</span> / {label}
      </div>
      <div className="md:col-span-8">{children}</div>
    </Reveal>
  )
}

export default function ProjectPage() {
  const { slug } = useParams()
  const p = projects.find((x) => x.slug === slug)
  useEffect(() => { if (p) document.title = `${p.title} — Sharmitha Selvakumar` }, [p])
  if (!p) return <NotFound />

  const t = typeMeta[p.type]
  const a = t.accent
  const s = statusMeta[p.status] ?? statusMeta.TODO
  const L = labels[p.type]
  const Header = headers[p.type]
  const idx = projects.indexOf(p)
  const next = projects[(idx + 1) % projects.length]
  const light = p.type === 'uiux'

  return (
    <main>
      <Header p={p} a={a} />

      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        {/* Facts bar */}
        <Reveal className="mt-14 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line md:grid-cols-4">
          {[
            ['Type', t.label],
            ['Role', p.role],
            ['Status', <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full" style={{ background: s.dot }} />{s.label}</span>],
            ['Year / Team', [p.year, p.team].filter(Boolean).join(' · ') || '—'],
          ].map(([k, v]) => (
            <div key={k} className="bg-ink p-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ash">{k}</div>
              <div className="mt-2 text-sm text-bone/90">{typeof v === 'string' ? <Fill>{v}</Fill> : v}</div>
            </div>
          ))}
        </Reveal>

        {/* Links — only real URLs become buttons */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {realLink(p.live) && (
            <a href={p.live} target="_blank" rel="noreferrer" data-cursor="Visit" className="inline-flex items-center gap-2 rounded-full px-5 py-3 font-mono text-[11px] uppercase tracking-widest text-ink" style={{ background: a }}>
              Open live project <Arrow />
            </a>
          )}
          {p.status === 'deployed' && !realLink(p.live) && <span className="todo">{p.live ?? 'TODO: live URL'}</span>}
          {realLink(p.github) ? (
            <a href={p.github} target="_blank" rel="noreferrer" data-cursor="Code" className="inline-flex items-center gap-2 rounded-full border border-bone/30 px-5 py-3 font-mono text-[11px] uppercase tracking-widest hover:border-bone">
              GitHub repository <Arrow />
            </a>
          ) : (
            p.github && <span className="todo">{p.github}</span>
          )}
        </div>

        <Reveal className="mt-20 max-w-4xl font-serif text-3xl font-light leading-snug md:text-[2.6rem]">
          <Fill>{p.overview}</Fill>
        </Reveal>

        <div className="mt-20">
          <Block n={1} label={L[0]} a={a}><p className="text-lg text-bone/85"><Fill>{p.purpose}</Fill></p></Block>
          <Block n={2} label={L[1]} a={a}><List items={p.built} a={a} /></Block>
          <Block n={3} label={L[2]} a={a}><List items={p.contributions} a={a} /></Block>
          <Block n={4} label="Built with" a={a}><Stack p={p} a={a} /></Block>
          {(p.outcome || p.design?.notes) && (
            <Block n={5} label={L[3]} a={a}>
              <p className="text-lg text-bone/85"><Fill>{p.outcome ?? p.design.notes}</Fill></p>
            </Block>
          )}
        </div>
      </div>

      {/* Visuals: light gallery for UI/UX case studies, dark elsewhere */}
      <section className={`mt-10 py-20 ${light ? 'bg-bone text-ink' : 'border-t border-line'}`}>
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className={`font-mono text-[11px] uppercase tracking-[0.2em] ${light ? 'text-ink/60' : 'text-ash'}`}>
            {light ? 'Screens' : 'Interface & implementation'}
          </div>
          {p.images.length ? (
            <div className={`mt-8 grid gap-6 ${p.imageLayout === 'phone' ? 'sm:grid-cols-2 lg:grid-cols-3 justify-items-center' : 'md:grid-cols-2'}`}>
              {p.images.map((img, i) => (
                <Reveal key={img.src} className={p.imageLayout === 'phone' ? 'w-full' : i === 0 ? 'md:col-span-2' : ''}>
                  <SmartImage src={img.src} alt={img.caption ?? p.title} className="w-full rounded-sm ring-1 ring-black/10" style={p.imageLayout === 'phone' ? { maxWidth: img.width ?? 390, margin: '0 auto' } : undefined} />
                  {img.caption && <p className="mt-2 font-mono text-[11px] opacity-60">{img.caption}</p>}
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <Cover seed={p.slug} accent={a} className="aspect-[16/10] md:col-span-2" label="Generated cover" />
              <div className={`flex aspect-[16/10] flex-col justify-end border border-dashed p-5 ${light ? 'border-ink/30' : 'border-line'}`}>
                <span className="todo">TODO: add screenshots to /public/projects/{p.slug}/ and list them in projects.js → images</span>
              </div>
            </div>
          )}
        </div>
      </section>

      <Link to={`/work/${next.slug}`} data-cursor="Next" className="group block border-t border-line">
        <div className="mx-auto flex max-w-[1600px] items-end justify-between px-5 py-16 md:px-10 md:py-24">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ash">Next project</div>
            <div className="mt-3 font-sans text-[12vw] font-bold uppercase leading-[0.85] tracking-[-0.05em] transition group-hover:font-serif group-hover:font-light group-hover:normal-case group-hover:italic md:text-[7vw]">
              {next.title}
            </div>
          </div>
          <Arrow className="text-5xl text-ember transition group-hover:rotate-45 md:text-7xl" />
        </div>
      </Link>
      <div className="mx-auto max-w-[1600px] px-5 pb-10 md:px-10">
        <Link to="/#work" className="font-mono text-[11px] uppercase tracking-widest text-ash hover:text-bone">← All projects</Link>
      </div>
    </main>
  )
}
