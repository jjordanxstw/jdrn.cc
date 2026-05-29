// state กลางที่อัปเดตจาก Lenis แล้วอ่านใน R3F (useFrame)
// ⚠️ INVARIANT: plain mutable object — read inside useFrame (Rig.tsx).
// Never move this into React state / context (no re-render per frame).
//   p   = progress ทั้งหน้า 0..1            (page scroll progress)
//   v   = ความเร็ว scroll                    (scroll velocity)
//   dim = ตัวคูณความทึบของโมเดล (Rig ตั้งตามขนาดจอ ให้โมเดลเบาลงไม่บังข้อความ)
export interface ScrollState {
  p: number
  v: number
  dim: number
}

export const scrollState: ScrollState = { p: 0, v: 0, dim: 0.6 }
