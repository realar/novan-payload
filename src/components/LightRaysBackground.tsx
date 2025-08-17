"use client"

import LightRays from '@/components/LightRays/LightRays.jsx'

export default function LightRaysBackground() {
  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: -1,
      pointerEvents: 'none'
    }}>
      <LightRays
        raysOrigin="top-center"
        raysColor="#ffffff"
        raysSpeed={1.5}
        lightSpread={1}
        rayLength={1.5}
        followMouse={true}
        mouseInfluence={0.1}
        noiseAmount={0.3}
        distortion={0}
        fadeDistance={2}
      />
    </div>
  )
}