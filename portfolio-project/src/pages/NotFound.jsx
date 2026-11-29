import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="grid min-h-[100svh] place-items-center px-5 text-center">
      <div>
        <div className="chrome font-serif text-[30vw] font-light italic leading-none md:text-[16vw]">404</div>
        <p className="mt-4 text-bone/70">This page isn’t part of the portfolio.</p>
        <Link to="/" className="mt-8 inline-block rounded-full bg-bone px-5 py-3 font-mono text-[11px] uppercase tracking-widest text-ink">Back home</Link>
      </div>
    </main>
  )
}
