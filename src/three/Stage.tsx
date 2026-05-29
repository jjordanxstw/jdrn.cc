import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { useGLTF } from '@react-three/drei'
import type { CSSProperties } from 'react'
import Rig from './Rig'
import { backdropModelUrl, models } from '../data/content'

// ⚠️ INVARIANT: Canvas must be fixed full-viewport — control positioning via the `style` prop
// (this overrides R3F's inline `position:relative`). Do NOT replace this with a CSS
// className; a class cannot override the inline style and the model will float to the top.
const fixedStyle: CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100vw',
  height: '100vh',
  zIndex: 0,
  pointerEvents: 'none',
}

export default function Stage() {
  return (
    <Canvas
      aria-hidden
      style={fixedStyle}
      shadows="soft"
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: false }}
      camera={{ position: [0, 0.2, 5], fov: 35 }}
      onCreated={({ gl }) => gl.setClearColor('#08080a')}
    >
      <fog attach="fog" args={['#08080a', 5, 14]} />
      {/* Chiaroscuro (Caravaggio): a near-black room. Only a whisper of *cold* ambient
          lives here so the shadow side reads as deep shadow — not pure black — keeping the
          model ~60–70% in shadow. The warm key + cold rim that sculpt the form live INSIDE
          the stage group (Rig.tsx) so they track the sculpture on every viewport/scroll. */}
      <ambientLight intensity={0.1} color="#aab4cc" />
      <Suspense fallback={null}>
        <Rig />
      </Suspense>
    </Canvas>
  )
}

// Preload real models once this (lazy) 3D chunk loads — i.e. only for capable,
// non-reduced-motion clients (Background.tsx gates the dynamic import).
const preloadUrls = Array.from(
  new Set([...models.map((m) => m.url), backdropModelUrl].filter(Boolean) as string[]),
)
preloadUrls.forEach((url) => useGLTF.preload(url, false))
