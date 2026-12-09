'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'

// 5x5 pixel letters. 1 = block, 0 = empty
const GLYPHS = {
  D: ['11110', '10001', '10001', '10001', '11110'],
  A: ['01110', '10001', '11111', '10001', '10001'],
  R: ['11110', '10001', '11110', '10010', '10001'],
  S: ['01111', '10000', '01110', '00001', '11110'],
  H: ['10001', '10001', '11111', '10001', '10001'],
  N: ['10001', '11001', '10101', '10011', '10001'],
  V: ['10001', '10001', '10001', '01010', '00100'],
}

function buildWord(word) {
  const rows = ['', '', '', '', '']
  word.split('').forEach((ch, i) => {
    GLYPHS[ch].forEach((line, r) => {
      rows[r] += (i ? '0' : '') + line
    })
  })
  return { rows, cols: rows[0].length }
}

const rand = (a, b) => a + Math.random() * (b - a)

export default function PixelPuzzle() {
  const boxRef = useRef(null)
  const holeRefs = useRef({})
  const drag = useRef(null)

  const [width, setWidth] = useState(0)
  const [holes, setHoles] = useState([]) // cell indexes that start empty
  const [filled, setFilled] = useState(() => new Set())
  const [pieces, setPieces] = useState([])
  const [dragging, setDragging] = useState(null)

  // Short word on phones so the blocks stay big enough to drop
  const word = width && width < 640 ? 'DV' : 'DARSHAN'
  const { rows, cols } = buildWord(word)
  const gap = width < 640 ? 4 : 6
  const cell = width ? Math.floor((width - gap * (cols - 1)) / cols) : 0

  const shuffle = useCallback(() => {
    const on = []
    rows.forEach((line, r) => line.split('').forEach((v, c) => v === '1' && on.push(r * cols + c)))
    const count = word === 'DV' ? 4 : 9
    const picked = [...on].sort(() => Math.random() - 0.5).slice(0, count)
    setHoles(picked)
    setFilled(new Set())
    setPieces(
      picked.map((_, i) => ({
        id: i,
        left: ((i + 0.5) / picked.length) * 100 + rand(-3, 3),
        top: rand(4, 26),
        rot: rand(-14, 14),
      }))
    )
  }, [word]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    const ro = new ResizeObserver(() => setWidth(el.clientWidth))
    ro.observe(el)
    setWidth(el.clientWidth)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    if (width) shuffle()
  }, [word, width ? 1 : 0]) // eslint-disable-line react-hooks/exhaustive-deps

  const place = (pieceId, holeIdx) => {
    setFilled((prev) => new Set(prev).add(holeIdx))
    setPieces((prev) => prev.filter((p) => p.id !== pieceId))
  }

  const nearestFreeHole = (cx, cy) => {
    let best = null
    let bestDist = cell * 1.4
    holes.forEach((idx) => {
      if (filled.has(idx)) return
      const el = holeRefs.current[idx]
      if (!el) return
      const r = el.getBoundingClientRect()
      const d = Math.hypot(r.left + r.width / 2 - cx, r.top + r.height / 2 - cy)
      if (d < bestDist) {
        bestDist = d
        best = idx
      }
    })
    return best
  }

  const onDown = (e, id) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { id, sx: e.clientX, sy: e.clientY }
    setDragging({ id, dx: 0, dy: 0 })
  }
  const onMove = (e) => {
    if (!drag.current) return
    setDragging({ id: drag.current.id, dx: e.clientX - drag.current.sx, dy: e.clientY - drag.current.sy })
  }
  const onUp = (e) => {
    if (!drag.current) return
    const r = e.currentTarget.getBoundingClientRect()
    const target = nearestFreeHole(r.left + r.width / 2, r.top + r.height / 2)
    if (target !== null) place(drag.current.id, target)
    drag.current = null
    setDragging(null)
  }
  // Keyboard fallback: Enter or Space drops the block into the next free slot
  const onKey = (e, id) => {
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    const free = holes.find((h) => !filled.has(h))
    if (free !== undefined) place(id, free)
  }

  const done = holes.length > 0 && filled.size === holes.length
  const trayH = cell ? Math.max(cell * 1.5 + 36, 90) : 90

  return (
    <section aria-label="Pixel puzzle game" className="bg-sun px-5 pb-16 pt-4 md:px-12 md:pb-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="label-pill">Bonus level</span>
            <h2 className="mt-4 font-display text-[clamp(1.8rem,5vw,3rem)] font-black uppercase leading-none tracking-tight">
              {done ? 'Nice one. Name complete.' : 'Finish the name'}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-sm font-bold">
              {done ? 'Thanks for playing.' : `${holes.length - filled.size} block${holes.length - filled.size === 1 ? '' : 's'} left. Drag them into the gaps.`}
            </p>
            <button onClick={shuffle} aria-label="Restart puzzle" className="btn-brut !min-h-[44px] !px-4 !py-2 bg-white">
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </div>

        <div ref={boxRef} className="select-none">
          {cell > 0 && (
            <>
              <div
                className="grid"
                style={{ gridTemplateColumns: `repeat(${cols}, ${cell}px)`, gap }}
                role="img"
                aria-label={`Pixel letters spelling ${word}`}
              >
                {rows.flatMap((line, r) =>
                  line.split('').map((v, c) => {
                    const idx = r * cols + c
                    if (v !== '1') return <span key={idx} style={{ width: cell, height: cell }} />
                    const isHole = holes.includes(idx)
                    const isFilled = filled.has(idx)
                    return (
                      <span
                        key={idx}
                        ref={(el) => {
                          if (isHole) holeRefs.current[idx] = el
                        }}
                        style={{ width: cell, height: cell }}
                        className={`rounded-[22%] transition-all duration-300 ${
                          isHole && !isFilled
                            ? 'border-2 border-dashed border-ink/50 bg-ink/10'
                            : isFilled
                            ? 'scale-100 bg-coral shadow-[0_0_0_2px_#111_inset]'
                            : 'bg-ink'
                        }`}
                      />
                    )
                  })
                )}
              </div>

              <div className="relative mt-8 rounded-2xl border-[3px] border-dashed border-ink/40" style={{ height: trayH }}>
                {pieces.length === 0 && (
                  <p className="absolute inset-0 flex items-center justify-center px-4 text-center text-sm font-bold text-ink/60">
                    {done ? 'All blocks placed.' : ''}
                  </p>
                )}
                {pieces.map((p) => {
                  const active = dragging?.id === p.id
                  return (
                    <button
                      key={p.id}
                      aria-label="Loose block. Drag it into an empty slot, or press Enter."
                      onPointerDown={(e) => onDown(e, p.id)}
                      onPointerMove={onMove}
                      onPointerUp={onUp}
                      onPointerCancel={onUp}
                      onKeyDown={(e) => onKey(e, p.id)}
                      className="absolute rounded-[22%] border-2 border-ink bg-coral shadow-[3px_3px_0_#111] focus-visible:outline-offset-4"
                      style={{
                        width: cell,
                        height: cell,
                        left: `calc(${p.left}% - ${cell / 2}px)`,
                        top: p.top,
                        touchAction: 'none',
                        cursor: active ? 'grabbing' : 'grab',
                        zIndex: active ? 30 : 1,
                        transform: active
                          ? `translate(${dragging.dx}px, ${dragging.dy}px) scale(1.12)`
                          : `rotate(${p.rot}deg)`,
                        transition: active ? 'none' : 'transform .3s cubic-bezier(.22,1,.36,1)',
                      }}
                    />
                  )
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
