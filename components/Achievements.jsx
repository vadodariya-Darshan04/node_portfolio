'use client'
import { siteData } from '@/data/portfolio'
import { Reveal, SectionHead } from './ui'

function splitPrize(prize = '') {
  const m = String(prize).match(/^(\d+)(st|nd|rd|th)$/i)
  return m ? { num: m[1], suffix: m[2] } : { num: null, suffix: '' }
}

export default function Achievements() {
  return (
    <section id="achievements" className="section-pad relative bg-ink text-white">
      <div className="mx-auto max-w-6xl">
        <SectionHead index="04" label="Podium" title="Wins &" outline="Awards" dark note="Competitions where the work got noticed." />

        <div className="flex flex-col gap-14">
          {siteData.achievements.map((group) => (
            <div key={group.event}>
              <Reveal>
                <p className="mb-6 border-l-[6px] border-sun pl-4 text-sm font-bold leading-relaxed text-sun">{group.event}</p>
              </Reveal>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((a, i) => {
                  const { num, suffix } = splitPrize(a.prize)
                  return (
                    <Reveal key={a.title} delay={0.08 * i}>
                      <div
                        className={`group h-full border-[3px] border-sun p-6 text-ink shadow-[6px_6px_0_#ffd60a] transition-all duration-200 hover:-translate-y-1.5 hover:shadow-[6px_12px_0_#ffd60a] ${
                          a.featured ? 'bg-coral' : 'bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <p className="font-display font-black leading-[0.9]">
                            <span className="text-[5rem]">{num ?? a.prizeLabel}</span>
                            <span className="text-3xl">{suffix}</span>
                          </p>
                          {a.featured && (
                            <span className="rounded-full border-2 border-ink bg-ink px-3 py-1 text-[11px] font-bold uppercase text-sun">Featured</span>
                          )}
                        </div>
                        <h3 className="mt-4 font-display text-2xl font-black uppercase leading-tight">{a.title}</h3>
                        <p className="mt-1 text-xs font-bold">{a.category}</p>
                        <p className="mt-4 text-sm leading-relaxed">{a.description}</p>
                      </div>
                    </Reveal>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
