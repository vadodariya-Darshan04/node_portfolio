'use client'
import { Smartphone, Globe, Brain } from 'lucide-react'
import { siteData } from '@/data/portfolio'
import { Reveal, SectionHead } from './ui'

const icons = [Smartphone, Globe, Brain]

export default function About() {
  const { about } = siteData
  const [lead, tail] = about.heading.split('&')

  return (
    <section id="about" className="section-pad relative">
      <div className="mx-auto max-w-6xl">
        <SectionHead index="01" label="About" title={lead.trim()} outline={tail ? `& ${tail.trim()}` : ''} />

        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="min-w-0 space-y-5 text-[15px] leading-relaxed md:text-base">
            <Reveal><p>{about.bio1}</p></Reveal>
            <Reveal delay={0.08}><p>{about.bio2}</p></Reveal>

            {about.bullets?.length > 0 && (
              <Reveal delay={0.14}>
                <ul className="space-y-2">
                  {about.bullets.map((b, i) => (
                    <li key={i} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 bg-ink" />{b}</li>
                  ))}
                </ul>
              </Reveal>
            )}

            <Reveal delay={0.2}>
              <a href="#contact" className="btn-brut mt-2 bg-ink text-sun">Let&apos;s connect</a>
            </Reveal>
          </div>

          <div className="grid min-w-0 gap-6">
            {about.specialties.map((s, i) => {
              const Icon = icons[i % icons.length]
              return (
                <Reveal key={s.title} delay={0.08 * i}>
                  <div className="card-brut group flex gap-5 p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-[8px_12px_0_#111]">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-[3px] border-ink bg-sun transition-transform duration-300 group-hover:rotate-6">
                      <Icon size={24} strokeWidth={2.4} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-black uppercase leading-tight">{s.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
