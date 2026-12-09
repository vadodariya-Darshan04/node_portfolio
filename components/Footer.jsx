'use client'
import { useEffect, useState } from 'react'
import { Github, Linkedin, ArrowUp, Download } from 'lucide-react'
import { siteData } from '@/data/portfolio'

const socialIcons = { github: Github, linkedin: Linkedin }

export default function Footer() {
  const [installEvent, setInstallEvent] = useState(null)

  // Chrome / Edge / Android fire this when the site can be installed as an app
  useEffect(() => {
    const onPrompt = (e) => {
      e.preventDefault()
      setInstallEvent(e)
    }
    const onInstalled = () => setInstallEvent(null)
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  const install = async () => {
    if (!installEvent) return
    installEvent.prompt()
    await installEvent.userChoice.catch(() => {})
    setInstallEvent(null)
  }

  return (
    <footer
      className="border-t-[3px] border-ink bg-sun px-5 py-10 md:px-12"
      style={{ paddingBottom: 'max(2.5rem, env(safe-area-inset-bottom))' }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <p className="font-display text-2xl font-black uppercase tracking-tight">{siteData.name}</p>
          <p className="mt-1 text-sm font-bold">{siteData.tagline}</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {siteData.socials.map((s) => {
            const Icon = socialIcons[s.platform]
            return (
              <a
                key={s.platform}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-[3px] border-ink bg-white px-5 text-sm font-bold transition-colors hover:bg-ink hover:text-sun"
              >
                {Icon && <Icon size={18} />} {s.label}
              </a>
            )
          })}
          {installEvent && (
            <button onClick={install} className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-[3px] border-ink bg-coral px-5 text-sm font-bold">
              <Download size={18} /> Install app
            </button>
          )}
          <a href="#hero" aria-label="Back to top" className="inline-flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-ink bg-ink text-sun transition-transform hover:-translate-y-1">
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-6xl text-center text-xs font-bold md:text-left">
        &copy; {new Date().getFullYear()} {siteData.name}. Built with Next.js.
      </p>
    </footer>
  )
}
