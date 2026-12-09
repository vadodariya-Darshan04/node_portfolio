'use client'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const lines = ['initializing portfolio', 'loading projects', 'compiling styles', 'ready']

export default function Loader() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    let seen = false
    try { seen = sessionStorage.getItem('dv-loaded') === '1' } catch {}
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (seen || reduce) {
      setVisible(false)
      return
    }
    const t = setTimeout(() => {
      setVisible(false)
      try { sessionStorage.setItem('dv-loaded', '1') } catch {}
    }, 1900)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          className="loader-guard fixed inset-0 z-[300] flex flex-col items-center justify-center bg-ink px-6"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <div className="w-full max-w-sm font-code text-sm text-sun">
            {lines.map((l, i) => (
              <motion.p
                key={l}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.35, duration: 0.3 }}
                className="py-1"
              >
                <span className="text-white/50">$ </span>
                {l}
                {i < lines.length - 1 ? '...' : ''}
              </motion.p>
            ))}
            <div className="mt-5 h-3 w-full overflow-hidden rounded-full border-2 border-sun">
              <motion.div
                className="h-full bg-sun"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.6, ease: 'easeInOut' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
