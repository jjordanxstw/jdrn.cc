import { useEffect, useMemo } from 'react'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import type { ModelDef } from '../types'

/* ────────────────────────────────────────────────────────────
  Real models — meshopt-compressed .glb
  - Clone per slot (drei's cached scene cannot be mutated/shared directly)
  - Center + normalize so largest dimension ≈ 1 unit (scan origins/scales vary)
  - Override material to flat white marble to enforce the monochrome theme
  ──────────────────────────────────────────────────────────── */
function GLBModel({ url, scale = 1 }: { url: string; scale?: number }) {
  // useGLTF(url, false): Draco off (no CDN), meshopt on (decoder bundled in three-stdlib).
  const { scene } = useGLTF(url, false)

  const { wrapper, material } = useMemo(() => {
    // Clone so we never mutate drei's shared cache and can mount the same model in
    // multiple crossfade slots. clone(true) shares geometry buffers (good — don't
    // dispose them); only the override material below is ours to dispose.
    const root = scene.clone(true)

    const box = new THREE.Box3().setFromObject(root)
    const size = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())
    const norm = 1 / (Math.max(size.x, size.y, size.z) || 1)
    root.scale.setScalar(norm)
    root.position.copy(center).multiplyScalar(-norm) // recenter around origin

    const mat = new THREE.MeshStandardMaterial({
      color: '#d9d6cf',
      roughness: 0.55,
      metalness: 0.0,
    })
    root.traverse((o) => {
      const mesh = o as THREE.Mesh
      if (mesh.isMesh) {
        mesh.castShadow = true
        mesh.receiveShadow = true
        mesh.material = mat
      }
    })

    const group = new THREE.Group()
    group.add(root)
    return { wrapper: group, material: mat }
  }, [scene])

  // Dispose only the material we created; geometry is shared via the GLTF cache.
  useEffect(() => () => material.dispose(), [material])

  return <primitive object={wrapper} scale={scale} />
}

/* ────────────────────────────────────────────────────────────
  PLACEHOLDER — faceted stone form + sigil lines
  Used when `url` is null (fallback placeholder)
  ──────────────────────────────────────────────────────────── */
function Placeholder({ scale = 1 }: { scale?: number }) {
  return (
    <group scale={scale}>
      <mesh castShadow>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color="#b7b4ac" roughness={0.5} metalness={0.05} flatShading />
      </mesh>
      {/* thin wireframe lines to read as engraved / cyber-sigil */}
      <mesh scale={1.001}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial wireframe color="#ffffff" transparent opacity={0.08} />
      </mesh>
    </group>
  )
}

export default function Sculpture({ model }: { model: ModelDef }) {
  if (model?.url) {
    return <GLBModel url={model.url} scale={model.scale ?? 1} />
  }
  return <Placeholder scale={model?.scale ?? 1.4} />
}
