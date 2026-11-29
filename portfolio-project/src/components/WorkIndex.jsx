import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { projects, typeMeta, statusMeta } from '../data/projects'
import { Cover, SectionLabel, SmartImage } from './ui'

const filters = ['all', ...Object.keys(typeMeta)]

export default function WorkIndex() {
  const [filter, setFilter] = useState('all')
  const [hover, setHover] = useState(null)
  const preview = useRef(null)
  const list = useMemo(() => projects.filter((p) => filter === 'all' || p.type === filter), [filter])

  const onMove = (e) => {
    if (preview.current) preview.current.style.transform = `translate(${e.clientX + 24}px, ${e.clientY - 120}px)`
  }

  return (
    <section id="work" className="relative mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-36" onPointerMove={onMove}>
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div>
          <SectionLabel n="01">Development</SectionLabel>
          <h2 className="mt-6 font-sans text-[14vw] font-bold uppercase leading-[0.82] tracking-[-0.05em] md:text-[8vw]">
            Code<span className="font-serif font-light lowercase italic text-ember">,</span>
            <br />
            <span className="outline-text">shipped &amp; built</span>
          </h2>
        </div>
        <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-widest transition ${
                filter === f ? 'border-bone bg-bone text-ink' : 'border-line text-bone/60 hover:border-bone/50 hover:text-bone'
              }`}
            >
              {f === 'all' ? `All · ${projects.length}` : typeMeta[f].label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-14 hidden grid-cols-12 gap-4 border-b border-line pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ash md:grid">
        <span className="col-span-1">No.</span>
        <span className="col-span-5">Project</span>
        <span className="col-span-2">Type</span>
        <span className="col-span-2">Built with</span>
        <span className="col-span-2 text-right">Status</span>
      </div>

      <motion.ol layout className="mt-4 md:mt-0" onPointerLeave={() => setHover(null)}>
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => {
            const t = typeMeta[p.type]
            const s = statusMeta[p.status] ?? statusMeta.TODO
            return (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: i * 0.03 }}
                className="border-b border-line"
              >
                <Link
                  to={`/work/${p.slug}`}
                  data-cursor="Open"
                  onPointerEnter={() => setHover(p)}
                  onFocus={() => setHover(p)}
                  className="group grid grid-cols-12 items-baseline gap-x-4 gap-y-2 py-6 md:py-7"
                >
                  <span className="col-span-2 font-mono text-xs text-ash md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
                  <span className="col-span-10 md:col-span-5">
                    <span className="block font-sans text-3xl font-medium tracking-tight transition-all duration-500 group-hover:translate-x-3 group-hover:font-serif group-hover:italic md:text-5xl" style={{ '--a': t.accent }}>
                      <span className="transition-colors group-hover:text-[var(--a)]">{p.title}</span>
                    </span>
                    <span className="mt-1 block text-sm text-ash">{p.tagline}</span>
                  </span>
                  <span className="col-span-6 col-start-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-bone/70 md:col-span-2 md:col-start-auto">
                    <span className="rounded-sm px-1.5 py-0.5 text-ink" style={{ background: t.accent }}>{t.code}</span>
                    {t.label}
                  </span>
                  <span className="hidden truncate font-mono text-[11px] text-ash md:col-span-2 md:block">
                    {p.stack.filter((x) => !x.startsWith('TODO')).slice(0, 3).join(' / ') || '—'}
                  </span>
                  <span className="col-span-4 flex items-center justify-end gap-2 font-mono text-[10px] uppercase tracking-widest text-bone/70 md:col-span-2">
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.dot }} />
                    {s.label}
                  </span>
                </Link>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </motion.ol>

      {/* floating preview (desktop pointer only) */}
      <div ref={preview} className="pointer-events-none fixed left-0 top-0 z-40 hidden [@media(hover:hover)]:block">
        <AnimatePresence>
          {hover && (
            <motion.div
              key={hover.slug}
              initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="h-56 w-80 overflow-hidden rounded-sm shadow-2xl shadow-black/60"
            >
              {hover.images[0] ? (
                <SmartImage src={hover.images[0].src} alt="" className="h-full w-full object-cover" />
              ) : (
                <Cover seed={hover.slug} accent={typeMeta[hover.type].accent} label={hover.title} className="h-full w-full" />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
