import { useEffect, useRef, useState } from 'react'

/** Dot + lagging ring. Elements with data-cursor="Label" grow the ring and show the label. */
export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const [label, setLabel] = useState('')
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine) return
    setEnabled(true)
    document.documentElement.classList.add('has-cursor')
    const p = { x: innerWidth / 2, y: innerHeight / 2 }, r = { ...p }
    let raf
    const move = (e) => {
      p.x = e.clientX; p.y = e.clientY
      const t = e.target.closest?.('[data-cursor], a, button')
      setLabel(t ? t.getAttribute('data-cursor') ?? '•' : '')
    }
    const loop = () => {
      r.x += (p.x - r.x) * 0.16; r.y += (p.y - r.y) * 0.16
      if (dot.current) dot.current.style.transform = `translate(${p.x}px,${p.y}px)`
      if (ring.current) ring.current.style.transform = `translate(${r.x}px,${r.y}px)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', move)
    loop()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [])

  if (!enabled) return null
  const big = label && label !== '•'
  return (
    <>
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[100] -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-ember" />
      <div ref={ring} className="pointer-events-none fixed left-0 top-0 z-[99]">
        <div
          className={`grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border transition-all duration-300 ease-out ${
            big ? 'h-20 w-20 border-bone bg-bone text-ink' : label ? 'h-12 w-12 border-ember' : 'h-8 w-8 border-bone/40'
          }`}
        >
          {big && <span className="font-mono text-[10px] uppercase tracking-widest">{label}</span>}
        </div>
      </div>
    </>
  )
}
