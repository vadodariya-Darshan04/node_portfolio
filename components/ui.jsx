'use client'
import { motion } from 'framer-motion'

export function Reveal({ children, delay = 0, className = '', y = 28 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function SectionHead({ index, label, title, outline, note, dark = false }) {
  return (
    <div className="mb-12 md:mb-16 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
      <div className="min-w-0">
        <Reveal>
          <span className="label-pill">{index} / {label}</span>
        </Reveal>
        <Reveal delay={0.08}>
          <h2
            className={`mt-5 font-display font-black uppercase leading-[0.95] tracking-[-0.04em] text-[clamp(2.4rem,8vw,4.75rem)] ${
              dark ? 'text-sun' : 'text-ink'
            }`}
          >
            {title}
            {outline && (
              <>
                {' '}
                <span style={{ WebkitTextStroke: `3px ${dark ? '#ffd60a' : '#111'}`, color: 'transparent' }}>{outline}</span>
              </>
            )}
          </h2>
        </Reveal>
      </div>
      {note && (
        <Reveal delay={0.16} className="md:max-w-xs">
          <p className={`text-sm font-bold leading-relaxed ${dark ? 'text-white/80' : 'text-ink'}`}>{note}</p>
        </Reveal>
      )}
    </div>
  )
}
