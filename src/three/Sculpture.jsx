import { useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

/* ────────────────────────────────────────────────────────────
   โมเดลจริง — ใช้เมื่อมี url ของไฟล์ .glb / .gltf
   วัสดุถูกแปลงเป็นโทนขาว/หินอ่อนอัตโนมัติเพื่อคุมธีมขาวดำ
   ──────────────────────────────────────────────────────────── */
function GLBModel({ url, scale = 1 }) {
  const { scene } = useGLTF(url)

  // คุมโทนวัสดุให้เป็นขาวดำ (ถ้าอยากใช้สีจริงของโมเดล ให้ลบ block นี้)
  scene.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true
      o.receiveShadow = true
      o.material = new THREE.MeshStandardMaterial({
        color: '#d9d6cf',
        roughness: 0.55,
        metalness: 0.0,
      })
    }
  })

  return <primitive object={scene} scale={scale} />
}

/* ────────────────────────────────────────────────────────────
   PLACEHOLDER — รูปทรงหินเหลี่ยม + เส้น sigil
   ใช้ไปก่อนจนกว่าจะใส่ไฟล์ .glb จริง
   ──────────────────────────────────────────────────────────── */
function Placeholder({ scale = 1 }) {
  return (
    <group scale={scale}>
      <mesh castShadow>
        <icosahedronGeometry args={[1, 1]} />
        <meshStandardMaterial color="#b7b4ac" roughness={0.5} metalness={0.05} flatShading />
      </mesh>
      {/* เส้น wireframe บาง ๆ ให้ความรู้สึก engraved / cyber-sigil */}
      <mesh scale={1.001}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial wireframe color="#ffffff" transparent opacity={0.08} />
      </mesh>
    </group>
  )
}

export default function Sculpture({ model, ...props }) {
  if (model?.url) {
    return <GLBModel url={model.url} scale={model.scale ?? 1} {...props} />
  }
  return <Placeholder scale={model?.scale ?? 1.4} {...props} />
}
