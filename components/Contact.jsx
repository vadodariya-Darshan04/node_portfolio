'use client'
import { useState } from 'react'
import { Github, Linkedin, MapPin, Mail } from 'lucide-react'
import * as emailjs from '@emailjs/browser'
import { siteData } from '@/data/portfolio'
import { Reveal } from './ui'

const socialIcons = { github: Github, linkedin: Linkedin }

const field =
  'w-full rounded-xl border-[3px] border-ink bg-white px-4 py-3.5 font-body text-sm text-ink placeholder:text-ink/40 transition-shadow focus:outline-none focus:shadow-[4px_4px_0_#111]'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const email = siteData.email.trim()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          to_email: email,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      )
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setStatus('idle'), 4000)
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  return (
    <section id="contact" className="section-pad relative bg-ink text-white">
      <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0">
          <Reveal>
            <span className="inline-block rounded-full border-[3px] border-sun bg-sun px-4 py-2 text-[13px] font-bold text-ink">06 / Contact</span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display font-black uppercase leading-[0.92] tracking-[-0.045em] text-sun text-[clamp(3rem,11vw,6rem)]">
              Let&apos;s<br />make it.
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-white/80">
              I&apos;m open to new opportunities. Whether you have a project, a question or just want to say hi, send a message.
            </p>
          </Reveal>

          <Reveal delay={0.24} className="mt-8 space-y-4 text-sm font-bold">
            <p className="flex items-center gap-3"><MapPin size={18} className="shrink-0 text-sun" /> {siteData.location}</p>
            <a href={`mailto:${email}`} className="flex items-center gap-3 break-all hover:text-sun">
              <Mail size={18} className="shrink-0 text-sun" /> {email}
            </a>
          </Reveal>

          <Reveal delay={0.3} className="mt-8 flex flex-wrap gap-3">
            {siteData.socials.map((s) => {
              const Icon = socialIcons[s.platform]
              return (
                <a
                  key={s.platform}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-[3px] border-sun px-5 text-sm font-bold text-sun transition-colors hover:bg-sun hover:text-ink"
                >
                  {Icon && <Icon size={18} />} {s.label}
                </a>
              )
            })}
          </Reveal>
        </div>

        <Reveal delay={0.12} className="min-w-0">
          <form onSubmit={handleSubmit} className="border-[3px] border-sun bg-sun p-5 text-ink shadow-[8px_8px_0_#ff5a36] md:p-7">
            <div className="space-y-5">
              <div>
                <label htmlFor="c-name" className="mb-2 block text-xs font-bold uppercase tracking-wider">Name</label>
                <input id="c-name" type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Your name" autoComplete="name" className={field} />
              </div>
              <div>
                <label htmlFor="c-email" className="mb-2 block text-xs font-bold uppercase tracking-wider">Email</label>
                <input id="c-email" type="email" name="email" value={form.email} onChange={handleChange} required placeholder="you@email.com" autoComplete="email" className={field} />
              </div>
              <div>
                <label htmlFor="c-message" className="mb-2 block text-xs font-bold uppercase tracking-wider">Message</label>
                <textarea id="c-message" name="message" value={form.message} onChange={handleChange} required rows={5} placeholder="Tell me about your project..." className={`${field} resize-none`} />
              </div>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="btn-brut w-full bg-ink text-sun disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === 'idle' && 'Send message'}
                {status === 'sending' && 'Sending...'}
                {status === 'success' && 'Message sent'}
                {status === 'error' && 'Failed, try again'}
              </button>
              <p role="status" className="min-h-[1.25rem] text-xs font-bold">
                {status === 'success' && 'Thanks, I will reply soon.'}
                {status === 'error' && 'Something went wrong. Check your connection or email me directly.'}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
