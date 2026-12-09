'use client'
import { GraduationCap, Briefcase } from 'lucide-react'
import { siteData } from '@/data/portfolio'
import { Reveal, SectionHead } from './ui'

function Column({ icon: Icon, title, children }) {
  return (
    <div className="min-w-0">
      <Reveal>
        <div className="mb-8 flex items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border-[3px] border-ink bg-ink text-sun">
            <Icon size={24} strokeWidth={2.2} />
          </span>
          <h3 className="font-display text-3xl font-black uppercase tracking-tight">{title}</h3>
        </div>
      </Reveal>
      <div className="relative">
        <div className="absolute bottom-2 left-[13px] top-2 w-[3px] bg-ink" />
        <div className="flex flex-col gap-8">{children}</div>
      </div>
    </div>
  )
}

function Dot({ filled }) {
  return (
    <span
      className={`absolute left-0 top-6 z-10 h-7 w-7 rounded-full border-[3px] border-ink ${filled ? 'bg-coral' : 'bg-white'}`}
    />
  )
}

export default function Experience() {
  const jobs = siteData.experience || []

  return (
    <section id="experience" className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute -right-40 bottom-10 h-[440px] w-[440px] rounded-full bg-sun-soft" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHead index="05" label="Path" title="Education &" outline="Experience" />

        <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
          <Column icon={GraduationCap} title="Education">
            {siteData.education.map((e, i) => (
              <Reveal key={e.degree} delay={0.08 * i}>
                <div className="relative pl-12">
                  <Dot filled={e.status === 'in_progress'} />
                  <div className="card-brut p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border-2 border-ink bg-sun px-3 py-0.5 text-xs font-bold">{e.period}</span>
                      {e.status === 'in_progress' && (
                        <span className="rounded-full border-2 border-ink bg-ink px-3 py-0.5 text-xs font-bold text-sun">In progress</span>
                      )}
                    </div>
                    <h4 className="mt-3 font-display text-xl font-black uppercase leading-tight">{e.degree}</h4>
                    <p className="mt-1 text-sm leading-relaxed">{e.institution}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </Column>

          <Column icon={Briefcase} title="Experience">
            {jobs.length > 0 ? (
              jobs.map((j, i) => (
                <Reveal key={`${j.title}-${j.company}`} delay={0.08 * i}>
                  <div className="relative pl-12">
                    <Dot filled={j.current} />
                    <div className="card-brut p-5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border-2 border-ink bg-sun px-3 py-0.5 text-xs font-bold">{j.period}</span>
                        {j.current && <span className="rounded-full border-2 border-ink bg-ink px-3 py-0.5 text-xs font-bold text-sun">Current</span>}
                      </div>
                      <h4 className="mt-3 font-display text-xl font-black uppercase leading-tight">{j.title}</h4>
                      <p className="mt-1 text-sm font-bold">
                        {j.companyUrl ? (
                          <a href={j.companyUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-2 underline-offset-4">{j.company}</a>
                        ) : j.company}
                        {j.location ? ` · ${j.location}` : ''}
                      </p>
                      {j.description && <p className="mt-3 text-sm leading-relaxed">{j.description}</p>}
                      {j.highlights?.length > 0 && (
                        <ul className="mt-3 space-y-2 text-sm leading-relaxed">
                          {j.highlights.map((h) => (
                            <li key={h} className="flex gap-3"><span className="mt-2 h-2 w-2 shrink-0 bg-ink" />{h}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))
            ) : (
              <Reveal>
                <div className="relative pl-12">
                  <Dot filled />
                  <div className="border-[3px] border-ink bg-ink p-5 text-white shadow-[8px_8px_0_#ff5a36]">
                    <h4 className="font-display text-xl font-black uppercase leading-tight text-sun">{siteData.availabilityText}</h4>
                    <p className="mt-2 text-sm leading-relaxed">
                      Looking for my next role. Internships, freelance projects and junior positions are all welcome.
                    </p>
                    <a href="#contact" className="btn-brut mt-5 bg-sun">Start a conversation</a>
                  </div>
                </div>
              </Reveal>
            )}
          </Column>
        </div>
      </div>
    </section>
  )
}
