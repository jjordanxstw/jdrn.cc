import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import Sculpture from './Sculpture'
import GothicWindow from './GothicWindow'
import { models } from '../data/content'
import { scrollState } from '../lib/scrollState'

/* ────────────────────────────────────────────────────────────
  ⚠️ INVARIANT (tuning): Model prominence tuning lives here
  - Models are placed as a dimmed background on the right so text remains readable
  ──────────────────────────────────────────────────────────── */
const POS_WIDE = { x: 2.0, y: 0.1, z: -1.2 } // wide viewport: push right, slight depth
const POS_NARROW = { x: 0.3, y: 0.4, z: -2.0 } // narrow/mobile: farther back, centered behind text
const DIM_WIDE = 0.9 // opacity multiplier on wide screens (0–1)
const DIM_NARROW = 0.42 // opacity multiplier on narrow/mobile screens
const BASE_SCALE = 0.85 // global model scale (smaller to read as background)

/* ── motion (Task 2): "drifting in a dark room" — slow, dreamy, never snappy ──
   We use THREE.MathUtils.damp (frame-rate-independent) like the rest of this file
   instead of a fixed per-frame lerp; ROT_DAMP λ≈2 ≈ a lerp factor of ~0.03 at 60fps. */
const IDLE_SPIN = 0.05 // rad/s — very slow continuous Y drift (was a snappier 0.1)
const BREATHE_AMP = 0.06 // X breathing amplitude (rad) ≈ ±3.4°, well within the ±15° cap
const BREATHE_SPEED = 0.18 // gentle breaths per second
const ROT_DAMP = 2 // damping λ for X breathing — low = dreamy/sluggish, no snapping

// Chiaroscuro key-light geometry, expressed in stage-local space (origin = sculpture
// center) so it tracks the model regardless of viewport/scroll. Intensities are tuned for
// three's physically-correct lighting (decay), NOT the legacy values in the brief.
const KEY_POS: [number, number, number] = [-3, 5, 3] // harsh light from upper-left
const RIM_POS: [number, number, number] = [4, 2, -3] // cold rim from behind-right

const smooth = (a: number, b: number, x: number) => {
  const t = THREE.MathUtils.clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}

// Ranges where each model is visually prominent (progress 0..1) — plateaus allow smooth crossfades
function weight(i: number, p: number) {
  if (i === 0) return 1 - smooth(0.26, 0.42, p)
  if (i === 1) return smooth(0.34, 0.5, p) * (1 - smooth(0.62, 0.76, p))
  // The last model stays prominent through the end (p→1) so footer/contact has a sculpture in-frame
  return smooth(0.68, 0.82, p)
}

function Slot({ index }: { index: number }) {
  const ref = useRef<THREE.Group>(null)
  const init = useRef(false)
  const model = models[index] ?? models[0]

  useFrame((state, dt) => {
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
    const op = o * scrollState.dim // multiply by dim so the model reads as a subdued background
    g.visible = op > 0.01
    g.scale.setScalar(BASE_SCALE * (0.92 + o * 0.18))
    g.position.y = (1 - o) * -0.8
    // dreamy drift: continuous slow Y spin + damped sine "breathing" on X (capped ≪ ±15°)
    g.rotation.y += dt * IDLE_SPIN
    const targetX = Math.sin(state.clock.elapsedTime * BREATHE_SPEED) * BREATHE_AMP
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, ROT_DAMP, dt)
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
  const keyRef = useRef<THREE.SpotLight | null>(null)
  const keyTarget = useRef<THREE.Object3D | null>(null)
  const { size } = useThree()

  // Aim the key SpotLight at the stage-local origin (the sculpture). The target must be a
  // node in the scene graph for its world matrix to update — keep it a child of the group.
  useEffect(() => {
    if (keyRef.current && keyTarget.current) keyRef.current.target = keyTarget.current
  }, [])

  useFrame((state, dt) => {
    const p = scrollState.p
    const wide = size.width > 900
    const pos = wide ? POS_WIDE : POS_NARROW
    scrollState.dim = wide ? DIM_WIDE : DIM_NARROW

    // Camera stays calm and only slightly pulls back (model is a background element)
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
      {/* Chiaroscuro key + rim live INSIDE the stage group so they track the sculpture on
          every viewport/scroll position (the group only translates, never rotates). The
          single harsh key + deep shadow does the "emerging from darkness" work; the rim is
          for depth, not fill. */}
      <spotLight
        ref={keyRef}
        position={KEY_POS}
        angle={Math.PI / 7}
        penumbra={0.15}
        decay={1.8}
        intensity={120}
        color="#fff5e0"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.001}
      />
      <object3D ref={keyTarget} />
      <pointLight position={RIM_POS} intensity={6} distance={12} decay={2} color="#c8d8f0" />
      <GothicWindow />
      {models.map((_, i) => (
        <Slot key={i} index={i} />
      ))}
    </group>
  )
}
