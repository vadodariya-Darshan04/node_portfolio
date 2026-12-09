'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { siteData } from '@/data/portfolio'

const popIn = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
})

// Stack shown inside the code card and in the marquee
const STACK = ['Flutter', 'Django', 'Python', 'PostgreSQL', 'MySQL', 'AI/ML']

function Counter({ to, label }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)

  useEffect(() => {
    if (!inView) return
    let raf
    let start
    const step = (t) => {
      if (!start) start = t
      const p = Math.min((t - start) / 1600, 1)
      setN(Math.round(p * to))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, to])

  return (
    <div ref={ref}>
      <p className="font-display text-4xl font-black leading-none md:text-5xl">{n}</p>
      <p className="mt-2 text-[11px] font-bold uppercase tracking-wider">{label}</p>
    </div>
  )
}

function CodeCard() {
  const lineCls = 'animate-show opacity-0 whitespace-pre'
  const d = (n) => ({ animationDelay: `${n}s` })
  return (
    <div className="relative px-3 py-8 sm:px-5">
      {/* floating chips */}
      <span className="absolute left-8 top-1 z-20 animate-floaty rounded-full border border-cyan-400/60 bg-[#0f1828]/90 px-4 py-2 font-code text-xs text-cyan-300 backdrop-blur sm:left-12 sm:text-[13px]">Flutter</span>
      <span className="absolute right-0 top-20 z-20 animate-floaty rounded-full border border-violet-400/60 bg-[#0f1828]/90 px-4 py-2 font-code text-xs text-violet-300 backdrop-blur sm:text-[13px]" style={{ animationDelay: '-2s' }}>AI/ML</span>
      <span className="absolute bottom-16 left-0 z-20 animate-floaty rounded-full border border-emerald-400/60 bg-[#0f1828]/90 px-4 py-2 font-code text-xs text-emerald-300 backdrop-blur sm:text-[13px]" style={{ animationDelay: '-3.5s' }}>Django</span>
      <span className="absolute bottom-1 right-8 z-20 animate-floaty rounded-full border border-amber-400/60 bg-[#0f1828]/90 px-4 py-2 font-code text-xs text-amber-300 backdrop-blur sm:right-12 sm:text-[13px]" style={{ animationDelay: '-1s' }}>Python</span>

      <div className="code-card relative overflow-hidden rounded-[26px] border border-white/15 bg-gradient-to-br from-[#22344d] via-[#172335] to-[#131c2b] shadow-[0_30px_60px_rgba(10,16,28,0.35),inset_0_1px_0_rgba(255,255,255,0.08)]">
        <div className="flex items-center gap-2.5 px-6 pb-4 pt-6 sm:px-8">
          <span className="h-4 w-4 rounded-full bg-[#ff5f57]" />
          <span className="h-4 w-4 rounded-full bg-[#febc2e]" />
          <span className="h-4 w-4 rounded-full bg-[#28c840]" />
          <span className="ml-3 text-[13px] text-[#69758a]">developer.ts</span>
        </div>

        <div className="overflow-x-auto px-6 pb-8 pt-1 text-[12.5px] leading-[2.15] text-[#aab4c5] sm:px-8 sm:text-[14px]">
          <div className={`${lineCls} tk-c`} style={d(0.3)}>{'// Full-Stack Developer'}</div>
          <div className={lineCls} style={d(0.6)}><span className="tk-k">const</span> <span className="tk-fn">developer</span> <span className="tk-p">=</span> <span className="tk-b">{'{'}</span></div>
          <div className={lineCls} style={d(0.9)}>{'  '}<span className="tk-key">name</span><span className="tk-p">:</span> <span className="tk-s">{`'${siteData.name}'`}</span><span className="tk-p">,</span></div>
          <div className={lineCls} style={d(1.2)}>{'  '}<span className="tk-key">role</span><span className="tk-p">:</span> <span className="tk-s">'Full-Stack Developer'</span><span className="tk-p">,</span></div>
          <div className={lineCls} style={d(1.5)}>{'  '}<span className="tk-key">stack</span><span className="tk-p">:</span> <span className="tk-b">[</span></div>
          <div className={lineCls} style={d(1.8)}>{'    '}<span className="tk-s">'{STACK[0]}'</span><span className="tk-p">,</span> <span className="tk-s">'{STACK[1]}'</span><span className="tk-p">,</span> <span className="tk-s">'{STACK[2]}'</span><span className="tk-p">,</span></div>
          <div className={lineCls} style={d(2.1)}>{'    '}<span className="tk-s">'{STACK[3]}'</span><span className="tk-p">,</span> <span className="tk-s">'{STACK[4]}'</span><span className="tk-p">,</span> <span className="tk-s">'{STACK[5]}'</span></div>
          <div className={lineCls} style={d(2.4)}>{'  '}<span className="tk-b">]</span><span className="tk-p">,</span></div>
          <div className={lineCls} style={d(2.7)}>{'  '}<span className="tk-key">available</span><span className="tk-p">:</span> <span className="tk-t">{String(!!siteData.availability)}</span></div>
          <div className={lineCls} style={d(3)}><span className="tk-b">{'}'}</span><span className="tk-p">;</span></div>
          <div className={lineCls} style={d(3.2)}>{' '}</div>
          <div className={`${lineCls} tk-c`} style={d(3.4)}>{"// Let's build something great"}</div>
          <div className={lineCls} style={d(3.7)}><span className="tk-fn">developer</span><span className="tk-p">.</span><span className="tk-b">build</span><span className="tk-p">();</span><span className="ml-1 inline-block h-4 w-2 animate-caret bg-[#fbbf24] align-[-3px]" /></div>
        </div>
      </div>
    </div>
  )
}

export default function Hero() {
  const [first, ...rest] = siteData.name.split(' ')
  const prizes = siteData.achievements.reduce((n, g) => n + g.items.length, 0)

  return (
    <section id="hero" className="relative overflow-hidden px-5 pb-16 pt-28 md:px-12 md:pb-24 md:pt-36">
      <div className="pointer-events-none absolute -right-36 top-28 h-[520px] w-[520px] rounded-full bg-sun-soft" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div className="min-w-0">
          <motion.span {...popIn(0)} className="label-pill">
            Full-stack / Creative tech / {siteData.location}
          </motion.span>

          <motion.h1
            {...popIn(0.1)}
            className="mt-6 font-display font-black uppercase leading-[0.92] tracking-[-0.05em] text-[clamp(2.6rem,12vw,5.2rem)] lg:text-[clamp(3.4rem,6.1vw,5.4rem)]"
          >
            {first}
            <br />
            <span className="outline-text">{rest.join(' ')}</span>
          </motion.h1>

          <motion.p {...popIn(0.22)} className="mt-6 max-w-lg text-[15px] leading-relaxed md:text-lg">
            {siteData.heroDescription}
          </motion.p>

          <motion.div {...popIn(0.32)} className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="btn-brut flex-1 bg-ink text-sun sm:flex-none">See my work</a>
            <a href="#contact" className="btn-brut flex-1 bg-white sm:flex-none">Hire me</a>
          </motion.div>

          <motion.div {...popIn(0.42)} className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-6">
            <Counter to={siteData.projects.length} label="Projects" />
            <span className="hidden h-12 w-[3px] bg-ink sm:block" />
            <Counter to={prizes} label="Podium finishes" />
            <span className="hidden h-12 w-[3px] bg-ink sm:block" />
            <Counter to={siteData.yearsExperience} label="Years coding" />
          </motion.div>
        </div>

        <motion.div {...popIn(0.3)} className="min-w-0">
          <CodeCard />
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="relative -mx-5 mt-16 overflow-hidden border-y-[3px] border-ink bg-ink py-4 md:-mx-12 md:mt-24" aria-hidden="true">
        <div className="flex w-max animate-marquee whitespace-nowrap font-display text-2xl font-black uppercase text-sun md:text-3xl">
          {[0, 1].map((k) => (
            <span key={k} className="pr-10">
              {['Flutter', 'Django', 'Next.js', 'Python', 'PostgreSQL', 'MySQL', 'AI / ML', 'Docker', 'Git'].map((s) => (
                <span key={s}>{s} <span className="mx-3 text-coral">✶</span></span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
