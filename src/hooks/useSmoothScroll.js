import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollState } from '../lib/scrollState.js'
import { setLenis } from '../lib/lenis.js'

gsap.registerPlugin(ScrollTrigger)

export default function useSmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    setLenis(lenis)

    lenis.on('scroll', (e) => {
      scrollState.p = lenis.progress || 0
      scrollState.v = e.velocity || 0
      ScrollTrigger.update()
    })

    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    // เผื่อฟอนต์/เลย์เอาต์โหลดเสร็จช้า ค่อย refresh ตำแหน่ง pin
    const t1 = setTimeout(refresh, 300)
    const t2 = setTimeout(refresh, 1200)

    return () => {
      window.removeEventListener('load', refresh)
      clearTimeout(t1); clearTimeout(t2)
      gsap.ticker.remove(raf)
      setLenis(null)
      lenis.destroy()
      ScrollTrigger.getAll().forEach((s) => s.kill())
    }
  }, [])
}
