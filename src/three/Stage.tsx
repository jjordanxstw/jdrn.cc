import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import { useGLTF } from '@react-three/drei'
import type { CSSProperties } from 'react'
import Rig from './Rig'
import { backdropModelUrl, models } from '../data/content'

// ⚠️ INVARIANT: Canvas พื้นหลังคงที่เต็มจอ — คุมตำแหน่งผ่าน "style prop" (override inline
// position:relative ของ R3F). ห้ามเปลี่ยนเป็น className เด็ดขาด (โมเดลจะลอยขึ้นบนสุด).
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
      shadows
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: false }}
      camera={{ position: [0, 0.2, 5], fov: 35 }}
      onCreated={({ gl }) => gl.setClearColor('#08080a')}
    >
      <fog attach="fog" args={['#08080a', 5, 14]} />
      {/* แสงโทนนวล — โมเดลเป็นหินในความมืด อ่านรูปทรงได้ชัดขึ้นแต่ยังไม่จ้าจนแย่งสายตา */}
      <ambientLight intensity={0.3} />
      <spotLight
        position={[3, 6, 4]}
        angle={0.5}
        penumbra={1}
        intensity={92}
        castShadow
        color="#ffffff"
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-4, 1, -3]} intensity={1.0} color="#ffffff" />
      {/* rim ด้านหลัง — ตัดขอบประติมากรรมให้เด้งออกจากพื้นหลังเกือบดำ */}
      <directionalLight position={[3, 4, -3]} intensity={1.8} color="#ffffff" />
      <pointLight position={[0, -2, 2]} intensity={3} color="#9aa0b5" />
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
