// Monochrome fallback shown instead of the 3D Canvas when WebGL is unavailable, the
// Canvas errors/suspends, or the user prefers reduced motion. On-theme + decorative.
export default function StaticBackdrop() {
  return <div className="static-backdrop" aria-hidden />
}
