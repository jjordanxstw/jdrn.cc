// Central state updated from Lenis and read inside R3F (`useFrame`).
// ⚠️ INVARIANT: plain mutable object — read inside `useFrame` (Rig.tsx).
// Never move this into React state / context (no re-render per frame).
//   p   = page progress 0..1
//   v   = scroll velocity
//   dim = opacity multiplier for models (Rig sets this per-viewport so models remain unobtrusive)
export interface ScrollState {
  p: number
  v: number
  dim: number
}

export const scrollState: ScrollState = { p: 0, v: 0, dim: 0.6 }
