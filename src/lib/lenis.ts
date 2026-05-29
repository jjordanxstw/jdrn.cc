// Store a single Lenis instance for `Nav` to call `scrollTo` (smooth scroll both ways).
// ⚠️ INVARIANT: navbar smooth-scroll relies on this single shared instance.
import type Lenis from 'lenis'

type ScrollToOptions = Parameters<Lenis['scrollTo']>[1]

let _lenis: Lenis | null = null
export const setLenis = (l: Lenis | null) => {
  _lenis = l
}
export const getLenis = () => _lenis

export function scrollToSection(target: string, opts: ScrollToOptions = {}) {
  if (_lenis) {
    _lenis.scrollTo(target, {
      duration: 1.5,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      ...opts,
    })
  } else {
    // fallback when Lenis is disabled (e.g. prefers-reduced-motion)
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
  }
}
