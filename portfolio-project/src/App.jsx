import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Nav from './components/Nav'
import Cursor from './components/Cursor'
import Home from './pages/Home'
import ProjectPage from './pages/ProjectPage'
import NotFound from './pages/NotFound'

/** Ember panel wipes across on every route change. */
function Page({ children }) {
  return (
    <>
      <motion.div
        className="pointer-events-none fixed inset-0 z-[90] origin-bottom bg-ember"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0, transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
        exit={{ scaleY: 1, originY: 1, transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } }}
        style={{ originY: 0 }}
      />
      {children}
    </>
  )
}

export default function App() {
  const location = useLocation()
  useEffect(() => {
    if (location.pathname === '/') document.title = 'Sharmitha Selvakumar — Developer & Designer'
  }, [location.pathname])

  return (
    <div className="grain">
      <a href="#work" className="sr-only z-[200] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:bg-bone focus:px-4 focus:py-2 focus:text-ink">
        Skip to work
      </a>
      <Cursor />
      <Nav />
      <AnimatePresence mode="wait" initial={false} onExitComplete={() => !location.hash && window.scrollTo(0, 0)}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page><Home /></Page>} />
          <Route path="/work/:slug" element={<Page><ProjectPage /></Page>} />
          <Route path="*" element={<Page><NotFound /></Page>} />
        </Routes>
      </AnimatePresence>
    </div>
  )
}
