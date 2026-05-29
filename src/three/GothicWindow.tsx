import { useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { backdropModelUrl } from '../data/content'
import { scrollState } from '../lib/scrollState'

/* ────────────────────────────────────────────────────────────
  ⚠️ TUNING — gothic-window backdrop (renders behind sculptures)
  The window frame is static (does not rotate like the Slots), subtle and non-blocking.
  - All values are stage-local (same <group> as the Slots in Rig)
  ──────────────────────────────────────────────────────────── */
const WINDOW_SCALE = 3.2 // normalize → scale up so the frame wraps the sculpture (~1.6u)
const WINDOW_POS = { x: 0, y: -0.2, z: -1.0 } // positioned behind the slots (more negative z)
const WINDOW_ROT_Y = 0 // face the camera; adjust if GLB forward isn't +z
const WINDOW_OPACITY = 0.4 // base opacity (multiplied by scrollState.dim per-viewport)
const WINDOW_COLOR = '#c7c4bc' // marble tone slightly darker than sculptures so it reads as background

/**
 * Single static gothic-window frame rendered behind the crossfading sculpture slots.
 * The slots all share the stage origin, so one window reads as the backdrop of every
 * model. Mirrors Sculpture's normalize + flat-marble override (textures/UVs are stripped
 * at build time). Opacity tracks scrollState.dim so it stays a subtle, never-blocking bg.
 */
export default function GothicWindow() {
  // useGLTF(url, false): Draco off (no CDN), meshopt on — same guarantee as the sculptures.
  const { scene } = useGLTF(backdropModelUrl, false)

  const { wrapper, material } = useMemo(() => {
    // Clone so we never mutate drei's shared cache. Geometry buffers stay shared; only
    // the override material below is ours to dispose.
    const root = scene.clone(true)

    // center + normalize so the largest dimension = 1 unit (scan origin/scale is arbitrary)
    const box = new THREE.Box3().setFromObject(root)
    const size = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())
    const norm = 1 / (Math.max(size.x, size.y, size.z) || 1)
    root.scale.setScalar(norm)
    root.position.copy(center).multiplyScalar(-norm)

    const mat = new THREE.MeshStandardMaterial({
      color: WINDOW_COLOR,
      roughness: 0.7,
      metalness: 0.0,
      transparent: true,
      opacity: 0, // fade in from invisible (avoids a first-frame pop)
    })
    root.traverse((o) => {
      const mesh = o as THREE.Mesh
      if (mesh.isMesh) {
        // Thin background element — skip shadows to stay clean + cheap.
        mesh.castShadow = false
        mesh.receiveShadow = false
        mesh.material = mat
      }
    })

    const group = new THREE.Group()
    group.add(root)
    return { wrapper: group, material: mat }
  }, [scene])

  // Dispose only the material we created; geometry is shared via the GLTF cache.
  useEffect(() => () => material.dispose(), [material])

  // Ease opacity toward the per-viewport dim target (kept out of React state — invariant).
  useFrame((_state, dt) => {
    material.opacity = THREE.MathUtils.damp(material.opacity, WINDOW_OPACITY * scrollState.dim, 3, dt)
  })

  return (
    <group
      position={[WINDOW_POS.x, WINDOW_POS.y, WINDOW_POS.z]}
      rotation={[0, WINDOW_ROT_Y, 0]}
      scale={WINDOW_SCALE}
    >
      <primitive object={wrapper} />
    </group>
  )
}
