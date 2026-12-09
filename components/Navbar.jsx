'use client'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { siteData } from '@/data/portfolio'

const links = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Toolbox' },
  { id: 'projects', label: 'Work' },
  { id: 'achievements', label: 'Podium' },
  { id: 'experience', label: 'Path' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('hero')

  // Highlight the link of the section that is on screen
  useEffect(() => {
    const ids = ['hero', ...links.map((l) => l.id)]
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  // Lock page scroll and allow Escape while the menu is open
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const goTo = (id) => {
    setOpen(false)
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
  }

  const first = siteData.name.split(' ')[0]

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-[100] px-3 md:px-8"
        style={{ paddingTop: 'max(12px, env(safe-area-inset-top))' }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border border-ink/15 bg-white/65 py-2 pl-3 pr-2 shadow-[0_8px_30px_rgba(17,17,17,0.12)] backdrop-blur-xl backdrop-saturate-150 md:pl-4">
          <button onClick={() => goTo('hero')} className="flex items-center gap-2.5 font-display text-lg font-black tracking-tight" aria-label="Back to top">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-sm text-sun">
              {siteData.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}
            </span>
            <span className="hidden uppercase sm:inline">{first}</span>
          </button>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => goTo(l.id)}
                className="relative rounded-full px-4 py-2.5 text-sm font-bold"
              >
                {active === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className={`relative transition-colors ${active === l.id ? 'text-sun' : 'hover:text-ink/60'}`}>{l.label}</span>
              </button>
            ))}
          </nav>

          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="min-h-[44px] rounded-full bg-ink px-5 text-sm font-bold text-sun transition-transform hover:scale-105 active:scale-95"
          >
            Menu +
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[200] flex flex-col bg-ink px-5 md:px-12"
            style={{ paddingTop: 'max(20px, env(safe-area-inset-top))', paddingBottom: 'max(24px, env(safe-area-inset-bottom))' }}
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex justify-end">
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="min-h-[44px] rounded-full border-[3px] border-sun bg-sun px-6 text-sm font-bold text-ink shadow-[5px_5px_0_#ff5a36] transition-all hover:translate-x-[5px] hover:translate-y-[5px] hover:shadow-none"
              >
                Close
              </button>
            </div>

            <nav className="mt-8 flex flex-1 flex-col justify-center gap-1 overflow-y-auto md:mt-4" aria-label="Menu">
              {links.map((l, i) => (
                <motion.button
                  key={l.id}
                  onClick={() => goTo(l.id)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex items-baseline gap-4 py-1 text-left font-display font-black uppercase leading-[1.02] tracking-[-0.035em] text-sun transition-colors hover:text-coral text-[clamp(2.4rem,11vw,5.5rem)]"
                >
                  <span className="font-body text-sm font-bold text-white/40">0{i + 1}</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-4">{l.label}</span>
                </motion.button>
              ))}
            </nav>

            <p className="pt-4 text-sm font-bold text-white/60">{siteData.email.trim()}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
