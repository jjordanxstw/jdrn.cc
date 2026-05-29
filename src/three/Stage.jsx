import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import Rig from './Rig.jsx'

// Canvas พื้นหลังคงที่เต็มจอ — คุมตำแหน่งผ่าน style prop (override inline ของ R3F)
const fixedStyle = { position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 0, pointerEvents: 'none' }

export default function Stage() {
  return (
    <Canvas
      style={fixedStyle}
      shadows
      dpr={[1, 1.8]}
      gl={{ antialias: true, alpha: false }}
      camera={{ position: [0, 0.2, 5], fov: 35 }}
      onCreated={({ gl }) => gl.setClearColor('#08080a')}
    >
      <fog attach="fog" args={['#08080a', 5, 14]} />
      {/* แสงโทนสลัว/นวล — ให้โมเดลเป็นเงาหินในความมืด ไม่จ้าจนแย่งสายตา */}
      <ambientLight intensity={0.16} />
      <spotLight position={[3, 6, 4]} angle={0.5} penumbra={1} intensity={70} castShadow color="#ffffff" shadow-mapSize={[1024, 1024]} />
      <directionalLight position={[-4, 1, -3]} intensity={0.7} color="#ffffff" />
      <pointLight position={[0, -2, 2]} intensity={3} color="#9aa0b5" />
      <Suspense fallback={null}>
        <Rig />
      </Suspense>
    </Canvas>
  )
}
