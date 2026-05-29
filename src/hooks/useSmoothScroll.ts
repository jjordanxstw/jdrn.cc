import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollState } from '../lib/scrollState'
import { setLenis } from '../lib/lenis'
import { prefersReducedMotion } from '../lib/capabilities'

gsap.registerPlugin(ScrollTrigger)

// ⚠️ INVARIANT: exactly one Lenis instance, driven by gsap.ticker; on 'scroll' it sets
// scrollState.p = lenis.progress and calls ScrollTrigger.update(); refresh on load/resize.
export default function useSmoothScroll() {
  useEffect(() => {
    // prefers-reduced-motion → native scroll: no Lenis smoothing, no continuous ticker.
    if (prefersReducedMotion()) {
      scrollState.p = 0
      return
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    setLenis(lenis)

    lenis.on('scroll', () => {
      scrollState.p = lenis.progress || 0
      scrollState.v = lenis.velocity || 0
      ScrollTrigger.update()
    })

    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    // In case fonts/layout finish loading slowly, refresh pin positions after short delays
    const t1 = setTimeout(refresh, 300)
    const t2 = setTimeout(refresh, 1200)

    return () => {
      window.removeEventListener('load', refresh)
      clearTimeout(t1)
      clearTimeout(t2)
      gsap.ticker.remove(raf)
      setLenis(null)
      lenis.destroy()
      ScrollTrigger.getAll().forEach((s) => s.kill())
    }
  }, [])
}
