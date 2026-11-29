import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { profile } from '../data/profile'

const ChromeObject = lazy(() => import('./ChromeObject'))
const ease = [0.16, 1, 0.3, 1]
const STRIPS = 7

/** Portrait cut into horizontal strips that drift apart with the cursor. */
function SlicedPortrait() {
  const [ok, setOk] = useState(true)
  const wrap = useRef(null)
  const strips = useRef([])

  useEffect(() => {
    if (!ok || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf, cur = 0, tgt = 0
    const move = (e) => {
      const b = wrap.current?.getBoundingClientRect()
      if (b) tgt = Math.max(-1, Math.min(1, (e.clientX - (b.left + b.width / 2)) / b.width))
    }
    const loop = () => {
      cur += (tgt - cur) * 0.06
      strips.current.forEach((s, i) => s && (s.style.transform = `translateX(${cur * (i % 2 ? 1 : -1) * (6 + i * 3)}px)`))
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', move); loop()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move) }
  }, [ok])

  return (
    <div ref={wrap} className="relative h-full w-full overflow-hidden bg-ink-3">
      {ok ? (
        Array.from({ length: STRIPS }, (_, i) => (
          <img
            key={i}
            ref={(n) => (strips.current[i] = n)}
            src={profile.portrait}
            alt={i === 0 ? `Portrait of ${profile.firstName} ${profile.lastName}` : ''}
            aria-hidden={i !== 0}
            onError={() => setOk(false)}
            className="absolute inset-0 h-full w-full scale-[1.06] object-cover grayscale contrast-[1.15] will-change-transform"
            style={{ clipPath: `inset(${(i / STRIPS) * 100}% 0 ${100 - ((i + 1) / STRIPS) * 100}% 0)` }}
          />
        ))
      ) : (
        <div className="absolute inset-0 grid place-items-center p-6 text-center">
          <span className="todo">TODO: add your photo at /public/portrait.jpg</span>
        </div>
      )}
      {/* ember tint on lower third + scanlines */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ember/35 via-transparent to-transparent mix-blend-color" />
      <div className="pointer-events-none absolute inset-0 opacity-30 [background:repeating-linear-gradient(0deg,transparent_0_3px,rgba(0,0,0,.5)_3px_4px)]" />
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-bone/10" />
    </div>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yName = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])
  const yImg = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} id="top" className="relative min-h-[100svh] overflow-hidden pt-16" aria-label="Introduction">
      {/* coordinates rail */}
      <div className="pointer-events-none absolute left-5 top-24 hidden flex-col gap-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ash md:left-10 md:flex">
        <span>[ Portfolio / Index ]</span>
        <span>12.97° N · 77.59° E — {profile.location}</span>
      </div>

      <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-[1600px] grid-cols-12 items-end px-5 pb-10 md:px-10 md:pb-14">
        {/* Portrait + chrome */}
        <motion.div
          style={{ y: yImg }}
          className="relative col-span-12 mt-6 aspect-[3/4] w-[78%] justify-self-end md:absolute md:right-[14%] md:top-[12%] md:mt-0 md:w-[30vw] md:max-w-[480px]"
          initial={{ clipPath: 'inset(100% 0 0 0)' }}
          animate={{ clipPath: 'inset(0% 0 0 0)' }}
          transition={{ duration: 1.4, delay: 0.3, ease }}
        >
          <SlicedPortrait />
          <span className="absolute -right-2 top-3 origin-top-right rotate-90 translate-x-full font-mono text-[10px] uppercase tracking-[0.3em] text-ash">
            fig. 01 — self, sliced
          </span>
        </motion.div>

        <div className="pointer-events-none absolute right-[-6%] top-[26%] z-20 aspect-square w-[52vw] md:right-auto md:left-[34%] md:top-[44%] md:w-[26vw] md:max-w-[420px]">
          <Suspense fallback={null}>
            <ChromeObject className="h-full w-full" />
          </Suspense>
        </div>

        {/* Name */}
        <motion.h1 style={{ y: yName }} className="relative z-30 col-span-12 -mt-28 leading-[0.8] md:mt-0" aria-label={`${profile.firstName} ${profile.lastName}`}>
          <span className="block overflow-hidden">
            <motion.span
              className="chrome block pr-4 font-serif text-[23vw] font-light italic tracking-[-0.04em] md:text-[15.5vw]"
              initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 1.2, delay: 0.15, ease }}
            >
              {profile.firstName}
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              className="block font-sans text-[13.2vw] font-bold uppercase tracking-[-0.06em] text-bone mix-blend-difference md:text-[10.4vw]"
              initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 1.2, delay: 0.3, ease }}
            >
              {profile.lastName}
            </motion.span>
          </span>
        </motion.h1>

        {/* Intro */}
        <motion.div style={{ opacity: fade }} className="relative z-30 col-span-12 mt-8 grid gap-6 md:col-span-12 md:mt-10 md:grid-cols-12">
          <motion.p
            className="max-w-md text-base leading-relaxed text-bone/80 md:col-span-5 md:text-lg"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.9, ease }}
          >
            {profile.intro}
          </motion.p>
          <motion.ul
            className="flex flex-wrap gap-x-5 gap-y-1 self-end font-mono text-[11px] uppercase tracking-[0.18em] text-ash md:col-span-4 md:col-start-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
          >
            {profile.roles.map((r, i) => (
              <li key={r}><span className="text-ember">{['/', '+', '×'][i] ?? '·'}</span> {r}</li>
            ))}
          </motion.ul>
          <motion.div
            className="flex gap-3 self-end md:col-span-3 md:justify-end"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.35 }}
          >
            <a href="#work" data-cursor="Code" className="rounded-full bg-bone px-5 py-3 font-mono text-[11px] uppercase tracking-widest text-ink transition hover:bg-ember">
              View code work
            </a>
            <a href="#design" data-cursor="Design" className="rounded-full border border-bone/30 px-5 py-3 font-mono text-[11px] uppercase tracking-widest transition hover:border-bone">
              Design
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
