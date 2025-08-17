"use client"

import { useEffect, useState } from 'react'
import { Logo } from '@/components/Logo/Logo'

const SLIDE_MS = 3000
const HOLD_MS = 200
const FADE_MS = 1000

export default function Preloader() {
  const [slideIn, setSlideIn] = useState(false)
  const [fading, setFading] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const t0 = setTimeout(() => setSlideIn(true), 100)
    const t1 = setTimeout(() => setFading(true), SLIDE_MS + HOLD_MS)
    const t2 = setTimeout(() => setHidden(true), SLIDE_MS + HOLD_MS + FADE_MS)

    return () => {
      clearTimeout(t0); clearTimeout(t1); clearTimeout(t2)
    }
  }, [])

  if (hidden) return null

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-black transition-opacity duration-[${FADE_MS}ms] ease-out ${fading ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
    >
      <div className="px-4 py-3 overflow-hidden">
        <div
          className={`transform transition-transform duration-[${SLIDE_MS}ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${slideIn ? 'translate-x-0' : '-translate-x-[120%]'}`}
          style={{ willChange: 'transform' }}
        >
          <Logo priority="high" loading="eager" />
        </div>
      </div>
    </div>
  )
}