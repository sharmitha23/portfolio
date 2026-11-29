import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { designCategories, designWorks, slidePath } from '../data/design'
import { projects } from '../data/projects'
import { Fill, Reveal, SectionLabel, SmartImage, useNaturalSize } from './ui'

// Aspect ratio comes from the image file itself; `aspect` in design.js is only the fallback.
function useAspect(work, i = 0) {
  const size = useNaturalSize(work && !work.project ? slidePath(work, i) : null)
  return size ? `${size.w}/${size.h}` : work?.aspect
}

const hang = [
  'md:w-[38%]', 'md:w-[26%] md:ml-[4%] md:mt-32', 'md:w-[28%] md:ml-[4%] md:mt-12',
  'md:w-[28%] md:ml-[8%]', 'md:w-[36%] md:ml-[4%] md:mt-24', 'md:w-[20%] md:ml-[4%]',
]

function Palette({ colors, className = '' }) {
  return (
    <div className={`flex h-full w-full ${className}`}>
      {colors.map((c) => (
        <div key={c} className="relative flex-1" style={{ background: c }}>
          <span className="absolute bottom-2 left-2 rotate-180 font-mono text-[9px] uppercase text-white mix-blend-difference [writing-mode:vertical-rl]">{c}</span>
        </div>
      ))}
    </div>
  )
}

function Placeholder({ work, i = 0 }) {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-ink-3 p-4">
      <span className="font-mono text-[10px] uppercase tracking-widest text-ash">{work.format}</span>
      <span className="todo self-start">TODO: add {slidePath(work, i)}</span>
    </div>
  )
}

function Thumb({ work }) {
  const proj = work.project && projects.find((p) => p.slug === work.project)
  if (proj?.design) return <Palette colors={proj.design.palette} />
  return <SmartImage src={slidePath(work, 0)} alt={work.title} className="h-full w-full object-cover" fallback={<Placeholder work={work} />} />
}

function Piece({ work, onOpen, className = '' }) {
  const aspect = useAspect(work)
  return (
    <Reveal className={`mb-14 w-full ${className}`}>
      <button onClick={() => onOpen(work)} data-cursor={work.project ? 'Case' : 'View'} className="group block w-full text-left">
        <div className="relative">
          {work.slides > 1 && (
            <div className="absolute inset-0 translate-x-2 translate-y-2 rotate-[1.5deg] bg-ink-3 ring-1 ring-line transition duration-500 group-hover:translate-x-5 group-hover:rotate-[4deg]" />
          )}
          <div className="relative overflow-hidden ring-1 ring-line" style={{ aspectRatio: aspect }}>
            <div className="h-full w-full transition duration-700 ease-out group-hover:scale-[1.04]"><Thumb work={work} /></div>
            {work.slides > 1 && (
              <span className="absolute right-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[10px] backdrop-blur">1 / {work.slides}</span>
            )}
          </div>
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-2xl italic leading-tight md:text-[1.7rem]"><Fill>{work.title}</Fill></h3>
          <span className="shrink-0 font-mono text-[10px] uppercase tracking-widest text-ember">{work.category}</span>
        </div>
        <p className="mt-1 font-mono text-[11px] text-ash">
          {work.client && <Fill>{work.client}</Fill>} {work.client && '· '}{work.format}
        </p>
      </button>
    </Reveal>
  )
}

function Lightbox({ work, onClose }) {
  const [i, setI] = useState(0)
  const close = useRef(null)
  const n = work.slides
  const size = useNaturalSize(slidePath(work, i))
  const [aw, ah] = (size ? [size.w, size.h] : work.aspect.split('/').map(Number))
  // Fit the screen, but never stretch past the file's real pixel width (stretching is what blurs).
  const frame = { aspectRatio: `${aw}/${ah}`, width: `min(90vw, ${size ? size.w + 'px' : '1200px'}, calc(78vh * ${aw / ah}))` }
  const go = (d) => setI((v) => (v + d + n) % n)

  useEffect(() => {
    close.current?.focus()
    const key = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [])

  return (
    <motion.div
      role="dialog" aria-modal="true" aria-label={work.title}
      className="fixed inset-0 z-[80] flex flex-col bg-ink/95 backdrop-blur-xl"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    >
      <div className="flex items-center justify-between gap-4 px-5 py-4 md:px-10">
        <div>
          <div className="font-serif text-xl italic md:text-2xl"><Fill>{work.title}</Fill></div>
          <div className="font-mono text-[10px] uppercase tracking-widest text-ash">{work.format}</div>
        </div>
        <button ref={close} onClick={onClose} className="rounded-full border border-line px-4 py-2 font-mono text-[10px] uppercase tracking-widest hover:border-bone">
          Close · Esc
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-5 md:px-24">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={i}
            drag={n > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => Math.abs(info.offset.x) > 60 && go(info.offset.x < 0 ? 1 : -1)}
            initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35 }}
            className="max-h-full overflow-hidden ring-1 ring-line"
            style={frame}
          >
            <SmartImage src={slidePath(work, i)} alt={`${work.title} — slide ${i + 1}`} className="h-full w-full object-contain" fallback={<Placeholder work={work} i={i} />} />
          </motion.div>
        </AnimatePresence>
        {n > 1 && (
          <>
            <button onClick={() => go(-1)} aria-label="Previous slide" className="absolute left-2 top-1/2 hidden -translate-y-1/2 rounded-full border border-line p-4 hover:border-bone md:block md:left-8">←</button>
            <button onClick={() => go(1)} aria-label="Next slide" className="absolute right-2 top-1/2 hidden -translate-y-1/2 rounded-full border border-line p-4 hover:border-bone md:block md:right-8">→</button>
          </>
        )}
      </div>

      {n > 1 && (
        <div className="flex items-center justify-center gap-2 py-6">
          {Array.from({ length: n }, (_, k) => (
            <button key={k} onClick={() => setI(k)} aria-label={`Slide ${k + 1}`} className={`h-1 rounded-full transition-all ${k === i ? 'w-8 bg-ember' : 'w-3 bg-line hover:bg-ash'}`} />
          ))}
          <span className="ml-3 font-mono text-[11px] text-ash">{i + 1} / {n}</span>
        </div>
      )}
    </motion.div>
  )
}

export default function DesignGallery() {
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState(null)
  const nav = useNavigate()
  const featured = designWorks.find((w) => w.featured)
  const rest = useMemo(
    () => designWorks.filter((w) => !w.featured && (cat === 'All' || w.category === cat)),
    [cat],
  )
  const featuredAspect = useAspect(featured)
  const onOpen = (w) => (w.project ? nav(`/work/${w.project}`) : setOpen(w))

  return (
    <section id="design" className="relative overflow-hidden border-y border-line bg-ink-2 py-28 md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <SectionLabel n="02">Design</SectionLabel>
            <h2 className="mt-6 font-serif text-[16vw] font-light italic leading-[0.8] tracking-[-0.03em] md:text-[9vw]">
              Made to be <span className="chrome">looked at</span>
            </h2>
          </div>
          <p className="self-end text-bone/70 md:col-span-4 md:col-start-9">
            Carousels and LinkedIn work. Most of it was designed for real audiences on Instagram and LinkedIn, where a layout gets about a second to earn attention.
          </p>
        </div>

        {featured && (cat === 'All' || cat === featured.category) && (
          <Reveal className="mt-20">
            <button onClick={() => onOpen(featured)} data-cursor="View" className="group grid w-full gap-6 text-left md:grid-cols-12 md:items-end">
              <div className="relative overflow-hidden ring-1 ring-line md:col-span-9" style={{ aspectRatio: featuredAspect }}>
                <div className="h-full w-full transition duration-[1200ms] ease-out group-hover:scale-[1.03]"><Thumb work={featured} /></div>
                <span className="absolute bottom-4 right-4 rounded-full bg-ember px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-ink">Featured</span>
              </div>
              <div className="md:col-span-3">
                <span className="font-mono text-[10px] uppercase tracking-widest text-ember">{featured.category} · {featured.slides} slides</span>
                <h3 className="mt-3 font-serif text-4xl italic leading-[1.05]">{featured.title}</h3>
                <p className="mt-3 font-mono text-[11px] text-ash">{featured.client}</p>
                <span className="mt-6 inline-block border-b border-bone/40 pb-1 font-mono text-[11px] uppercase tracking-widest group-hover:border-ember group-hover:text-ember">Open slides →</span>
              </div>
            </button>
          </Reveal>
        )}

        <div className="mt-20 flex flex-wrap gap-2" role="tablist" aria-label="Filter design work">
          {designCategories.map((c) => (
            <button
              key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
              className={`rounded-full border px-4 py-2 font-mono text-[10px] uppercase tracking-widest transition ${
                cat === c ? 'border-ember bg-ember text-ink' : 'border-line text-bone/60 hover:text-bone'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-start">
          {rest.map((w, i) => <Piece key={w.slug} work={w} onOpen={onOpen} className={hang[i % hang.length]} />)}
        </div>
      </div>

      <AnimatePresence>{open && <Lightbox work={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}
