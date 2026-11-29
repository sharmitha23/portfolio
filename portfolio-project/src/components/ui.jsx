import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { isTodo } from '../data/profile'

/** Renders TODO strings as a visible placeholder chip. */
export function Fill({ children, as: Tag = 'span', className = '' }) {
  if (children == null) return null
  if (isTodo(children)) return <span className="todo">{children}</span>
  return <Tag className={className}>{children}</Tag>
}

export const realLink = (v) => typeof v === 'string' && v.length > 0 && !isTodo(v)

export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </M>
  )
}

/** Splits a line into words that rise in on view. */
export function SplitLine({ text, className = '', delay = 0 }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom" aria-hidden>
          <motion.span
            className="inline-block"
            initial={{ y: '110%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: delay + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
          >
            {w}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  )
}

export function SectionLabel({ n, children }) {
  return (
    <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-ash">
      <span className="text-ember">{n}</span>
      <span className="h-px w-10 bg-line" />
      <span>{children}</span>
    </div>
  )
}

// deterministic pseudo-random from a string
const seeded = (str) => {
  let h = 2166136261
  for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296
}

/** Generated abstract cover used until a real screenshot exists. */
export function Cover({ seed, accent = '#ff5a2b', label, className = '' }) {
  const r = seeded(seed)
  const rings = Array.from({ length: 5 }, () => ({ cx: 20 + r() * 60, cy: 20 + r() * 60, rr: 10 + r() * 40 }))
  const lines = Array.from({ length: 14 }, (_, i) => i)
  const angle = Math.floor(r() * 180)
  return (
    <div className={`relative overflow-hidden bg-ink-3 ${className}`}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id={`g-${seed}`} cx="30%" cy="30%">
            <stop offset="0" stopColor={accent} stopOpacity=".55" />
            <stop offset="1" stopColor={accent} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill={`url(#g-${seed})`} />
        <g transform={`rotate(${angle} 50 50)`} stroke="#ece8df" strokeOpacity=".08" strokeWidth=".3">
          {lines.map((i) => <line key={i} x1="-50" x2="150" y1={i * 8 - 4} y2={i * 8 - 4} />)}
        </g>
        {rings.map((c, i) => (
          <circle key={i} cx={c.cx} cy={c.cy} r={c.rr} fill="none" stroke={i === 0 ? accent : '#ece8df'} strokeOpacity={i === 0 ? 0.8 : 0.18} strokeWidth=".35" />
        ))}
      </svg>
      {label && (
        <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-widest text-bone/50">{label}</span>
      )}
    </div>
  )
}

/** Image with graceful fallback to a placeholder frame naming the expected file. */
export function SmartImage({ src, alt, className = '', fallback, style }) {
  const [failed, setFailed] = useState(!src)
  if (failed)
    return (
      fallback ?? (
        <div className={`grid place-items-center bg-ink-3 p-4 text-center ${className}`} style={style}>
          <span className="todo">TODO: add {src || 'image'}</span>
        </div>
      )
    )
  return <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} className={className} style={style} />
}

export function Arrow({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={`h-[1em] w-[1em] ${className}`} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

/** Reads an image's real pixel size, so each design shows at its true proportions. */
export function useNaturalSize(src) {
  const [size, setSize] = useState(null)
  useEffect(() => {
    if (!src) return
    let live = true
    const im = new Image()
    im.onload = () => live && setSize({ w: im.naturalWidth, h: im.naturalHeight })
    im.src = src
    return () => { live = false }
  }, [src])
  return size
}
