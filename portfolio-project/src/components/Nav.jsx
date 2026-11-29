import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { profile } from '../data/profile'

const items = [
  ['Work', 'work', '01'],
  ['Design', 'design', '02'],
  ['About', 'about', '03'],
  ['Experience', 'experience', '04'],
  ['Contact', 'contact', '06'],
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  const href = (id) => (pathname === '/' ? `#${id}` : `/#${id}`)

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${scrolled ? 'bg-ink/70 backdrop-blur-md' : ''}`}>
      <nav className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-5 md:px-10" aria-label="Main">
        <Link to="/" className="group flex items-baseline gap-2" aria-label="Sharmitha Selvakumar — home">
          <span className="font-serif text-2xl italic leading-none">S</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-ash transition-colors group-hover:text-bone">
            {profile.firstName} {profile.lastName}
          </span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {items.map(([label, id, n], i) => (
            <li key={id}>
              <a href={href(id)} className="group relative font-mono text-[11px] uppercase tracking-[0.18em] text-bone/70 hover:text-bone">
                <span className="mr-1 text-ember/70">{n}</span>{label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-ember transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <span className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-ash lg:flex">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-volt" /> Open to internships
        </span>

        <button
          className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <span className={`h-px w-6 bg-bone transition ${open ? 'translate-y-[3.5px] rotate-45' : ''}`} />
          <span className={`h-px w-6 bg-bone transition ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-end bg-ink px-6 pb-14 md:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            {items.map(([label, id, n], i) => (
              <motion.a
                key={id}
                href={href(id)}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 border-b border-line py-3 font-serif text-5xl italic"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.05 }}
              >
                <span className="font-mono text-xs not-italic text-ember">{n}</span>{label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
