import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import Sculpture from './Sculpture'
import GothicWindow from './GothicWindow'
import { models } from '../data/content'
import { scrollState } from '../lib/scrollState'

/* ────────────────────────────────────────────────────────────
   ⚠️ INVARIANT (tuning): จูนความ "เด่น/เบา" ของโมเดลที่นี่
   - โมเดลถูกวางเป็น background ทางขวา + จาง เพื่อเหลือพื้นที่อ่าน
   ──────────────────────────────────────────────────────────── */
const POS_WIDE = { x: 2.0, y: 0.1, z: -1.2 } // จอกว้าง: ดันไปขวา ถอยหลังนิด
const POS_NARROW = { x: 0.3, y: 0.4, z: -2.0 } // จอแคบ/มือถือ: ถอยไกล อยู่กลางหลังข้อความ
const DIM_WIDE = 0.9 // ความทึบสูงสุดบนจอกว้าง (0–1) — โมเดลอยู่ขวา ไม่ทับข้อความ จึงเข้มได้
const DIM_NARROW = 0.42 // ความทึบบนมือถือ (อยู่กลางหลังข้อความ — เก็บไว้พออ่านง่าย)
const BASE_SCALE = 0.85 // ขนาดรวม (เล็กลงให้ดูเป็นบรรยากาศ)

const smooth = (a: number, b: number, x: number) => {
  const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}

// ช่วงที่โมเดลแต่ละตัวเด่น (ตาม progress 0..1) — มี plateau ให้ crossfade เนียน
function weight(i: number, p: number) {
  if (i === 0) return 1 - smooth(0.26, 0.42, p)
  if (i === 1) return smooth(0.34, 0.5, p) * (1 - smooth(0.62, 0.76, p))
  // ตัวสุดท้ายค้างเด่นยาวถึงล่างสุด (p→1) เพื่อให้ footer/contact มีประติมากรรมในกรอบ ไม่ใช่หน้าต่างเปล่า
  return smooth(0.68, 0.82, p)
}

function Slot({ index }: { index: number }) {
  const ref = useRef<THREE.Group>(null)
  const init = useRef(false)
  const model = models[index] ?? models[0]

  useFrame((_state, dt) => {
    const g = ref.current
    if (!g) return
    if (!init.current) {
      g.traverse((obj) => {
        const m = obj as THREE.Mesh
        if (m.material) {
          const mat = m.material as THREE.Material
          mat.transparent = true
          mat.userData.base = mat.opacity
        }
      })
      init.current = true
    }
    const w = weight(index, scrollState.p)
    g.userData.o = THREE.MathUtils.damp(g.userData.o ?? 0, w, 6, dt)
    const o = g.userData.o as number
    const op = o * scrollState.dim // คูณ dim ให้โมเดลเบาลง
    g.visible = op > 0.01
    g.scale.setScalar(BASE_SCALE * (0.92 + o * 0.18))
    g.position.y = (1 - o) * -0.8
    g.rotation.y += dt * 0.1
    g.traverse((obj) => {
      const m = obj as THREE.Mesh
      if (m.material) {
        const mat = m.material as THREE.Material
        mat.opacity = ((mat.userData.base as number) ?? 1) * op
      }
    })
  })

  return (
    <group ref={ref}>
      <Sculpture model={model} />
    </group>
  )
}

export default function Rig() {
  const stage = useRef<THREE.Group>(null)
  const { size } = useThree()

  useFrame((state, dt) => {
    const p = scrollState.p
    const wide = size.width > 900
    const pos = wide ? POS_WIDE : POS_NARROW
    scrollState.dim = wide ? DIM_WIDE : DIM_NARROW

    // กล้องนิ่ง ๆ เลื่อนถอยน้อยลง (โมเดลเป็น bg อยู่แล้ว ไม่ต้องดราม่ามาก)
    state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, 5 + p * 1.0, 3, dt)
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, 0.2 - p * 0.25, 3, dt)
    state.camera.lookAt(0, 0, 0)

    if (stage.current) {
      stage.current.position.x = THREE.MathUtils.damp(stage.current.position.x, pos.x, 3, dt)
      stage.current.position.y = THREE.MathUtils.damp(
        stage.current.position.y,
        pos.y - p * 0.3,
        3,
        dt,
      )
      stage.current.position.z = THREE.MathUtils.damp(stage.current.position.z, pos.z, 3, dt)
    }
  })

  return (
    <group ref={stage}>
      <GothicWindow />
      {models.map((_, i) => (
        <Slot key={i} index={i} />
      ))}
    </group>
  )
}
