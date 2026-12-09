'use client'
import Image from 'next/image'
import { Github, ArrowUpRight } from 'lucide-react'
import { siteData } from '@/data/portfolio'
import { Reveal, SectionHead } from './ui'

function Placeholder() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-ink">
      <span className="font-display text-5xl font-black text-sun">&lt;/&gt;</span>
    </div>
  )
}

function Project({ p, index }) {
  const flip = index % 2 === 1
  return (
    <Reveal>
      <article className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div className={`min-w-0 ${flip ? 'lg:order-2' : ''}`}>
          <div className="group border-[3px] border-ink bg-white shadow-[10px_10px_0_#111] transition-all duration-300 hover:translate-x-[6px] hover:translate-y-[6px] hover:shadow-[4px_4px_0_#111]">
            <div className="relative aspect-video w-full overflow-hidden border-b-[3px] border-ink bg-sun-soft">
              {p.image ? (
                <Image
                  src={p.image}
                  alt={`${p.title} screenshot`}
                  fill
                  sizes="(min-width:1024px) 540px, 100vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                />
              ) : (
                <Placeholder />
              )}
              {p.status && (
                <span className="absolute bottom-3 left-3 rounded-full border-2 border-ink bg-white px-3 py-1 text-xs font-bold uppercase">
                  {p.status === 'wip' ? 'In progress' : p.status}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className={`min-w-0 ${flip ? 'lg:order-1' : ''}`}>
          <span className="font-display text-6xl font-black leading-none text-transparent [-webkit-text-stroke:2px_#111]">{p.num}</span>
          <h3 className="mt-3 font-display text-[clamp(1.6rem,3.2vw,2.4rem)] font-black uppercase leading-[1.02] tracking-tight">{p.title}</h3>
          {p.tagline && <p className="mt-2 text-sm font-bold">{p.tagline}</p>}
          <p className="mt-4 text-[15px] leading-relaxed">{p.description}</p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {p.tech.map((t) => (
              <li key={t} className="rounded-full border-2 border-ink bg-sun-soft px-3 py-1 text-xs font-bold">{t}</li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-4">
            {p.github && (
              <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn-brut bg-ink text-sun">
                <Github size={18} /> GitHub
              </a>
            )}
            {p.live && (
              <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn-brut bg-white">
                Live demo <ArrowUpRight size={18} />
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section-pad relative">
      <div className="mx-auto max-w-6xl">
        <SectionHead index="03" label="Work" title="Selected" outline="Work" note="Projects I have designed, built and shipped." />
        <div className="flex flex-col gap-20 md:gap-28">
          {siteData.projects.map((p, i) => (
            <Project key={p.num} p={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
