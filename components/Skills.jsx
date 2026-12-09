'use client'
import { siteData } from '@/data/portfolio'
import { Reveal, SectionHead } from './ui'

const tints = ['bg-white', 'bg-white', 'bg-white', 'bg-white', 'bg-white', 'bg-white', 'bg-coral']

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute -left-48 top-40 h-[460px] w-[460px] rounded-full bg-sun-soft" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHead index="02" label="Toolbox" title="Tools &" outline="Tech" note="Technologies I build with, grouped by what I use them for." />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteData.skills.map((cat, i) => (
            <Reveal key={cat.category} delay={0.05 * (i % 3)}>
              <div className={`card-brut h-full p-6 ${tints[i % tints.length]} transition-all duration-200 hover:-translate-y-1 hover:shadow-[8px_12px_0_#111]`}>
                <h3 className="border-b-[3px] border-ink pb-3 font-display text-xl font-black uppercase tracking-tight">{cat.category}</h3>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {cat.items.map((s) => (
                    <li key={s.name} className="chip-brut cursor-default !py-1.5 !pl-2 !pr-3.5 text-[13px]">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sun-soft">
                        <i className={`${s.icon} text-base`} aria-hidden="true" />
                      </span>
                      {s.name}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
