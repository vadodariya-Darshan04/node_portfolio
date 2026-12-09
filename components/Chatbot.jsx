'use client'
import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Bot } from 'lucide-react'
import { siteData } from '@/data/portfolio'

const suggestions = ['What skills do you have?', 'Tell me about your projects', 'Are you available to hire?']

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(true)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 300)
  }, [isOpen])

  const sendMessage = async (text) => {
    const msg = (text || input).trim()
    if (!msg) return

    setInput('')
    setShowSuggestions(false)
    setMessages((prev) => [...prev, { role: 'user', text: msg }])
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg }),
      })
      const data = await res.json()
      setMessages((prev) => [...prev, { role: 'bot', text: data.response || data.error || 'Something went wrong.' }])
    } catch {
      setMessages((prev) => [...prev, { role: 'bot', text: 'Connection error. Please try again.' }])
    } finally {
      setLoading(false)
    }
  }

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <>
      <button
        onClick={() => setIsOpen((o) => !o)}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
        aria-expanded={isOpen}
        className="fixed z-[150] flex h-14 w-14 items-center justify-center rounded-full border-[3px] border-ink bg-coral text-ink shadow-[4px_4px_0_#111] transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
        style={{ right: 'max(16px, env(safe-area-inset-right))', bottom: 'max(16px, env(safe-area-inset-bottom))' }}
      >
        {isOpen ? <X size={24} strokeWidth={2.6} /> : <MessageCircle size={24} strokeWidth={2.6} />}
      </button>

      <div
        role="dialog"
        aria-label="Chat with the portfolio assistant"
        aria-hidden={!isOpen}
        className={`fixed z-[149] flex flex-col overflow-hidden border-[3px] border-ink bg-white shadow-[8px_8px_0_#111] transition-all duration-300 ${
          isOpen ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
        style={{
          right: 'max(16px, env(safe-area-inset-right))',
          bottom: 'calc(max(16px, env(safe-area-inset-bottom)) + 70px)',
          width: 'min(24rem, calc(100vw - 32px))',
          height: 'min(30rem, calc(100dvh - 140px))',
        }}
      >
        <div className="flex shrink-0 items-center gap-3 border-b-[3px] border-ink bg-sun px-4 py-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink bg-ink text-sun"><Bot size={18} /></span>
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-black uppercase">Ask about {siteData.name.split(' ')[0]}</p>
            <p className="text-[11px] font-bold">AI portfolio assistant</p>
          </div>
          <span className="ml-auto flex items-center gap-1.5 text-[11px] font-bold">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-600" /> Online
          </span>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto bg-[#fffbe6] p-4">
          <div className="flex gap-2.5">
            <div className="max-w-[85%] rounded-2xl rounded-tl-sm border-2 border-ink bg-white px-3.5 py-2.5 text-sm leading-relaxed">
              Hi! I&apos;m {siteData.name.split(' ')[0]}&apos;s AI assistant. Ask me about his skills, projects, education or achievements.
            </div>
          </div>

          {showSuggestions && (
            <div className="flex flex-wrap gap-2 pt-1">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className="rounded-full border-2 border-ink bg-white px-3 py-1.5 text-xs font-bold transition-colors hover:bg-sun"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : ''}`}>
              <div
                className={`max-w-[85%] whitespace-pre-wrap rounded-2xl border-2 border-ink px-3.5 py-2.5 text-sm leading-relaxed ${
                  m.role === 'user' ? 'rounded-tr-sm bg-sun' : 'rounded-tl-sm bg-white'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex">
              <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm border-2 border-ink bg-white px-4 py-3">
                {[0, 150, 300].map((delay) => (
                  <span key={delay} className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink" style={{ animationDelay: `${delay}ms` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="shrink-0 border-t-[3px] border-ink bg-white p-3">
          <div className="flex items-end gap-2">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Ask anything about me..."
              rows={1}
              aria-label="Your question"
              className="flex-1 resize-none rounded-xl border-2 border-ink bg-white px-3.5 py-2.5 text-sm leading-relaxed placeholder:text-ink/40 focus:outline-none focus:shadow-[3px_3px_0_#111]"
              style={{ maxHeight: '80px', fontSize: '16px' }}
            />
            <button
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
              aria-label="Send"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-ink text-sun transition-transform active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
