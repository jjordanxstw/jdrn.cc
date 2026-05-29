// เก็บ Lenis instance ตัวเดียวไว้ให้ Nav เรียกใช้ scrollTo (เลื่อน smooth ทั้งไป/กลับ)
let _lenis = null
export const setLenis = (l) => { _lenis = l }
export const getLenis = () => _lenis

export function scrollToSection(target, opts = {}) {
  if (_lenis) {
    _lenis.scrollTo(target, { duration: 1.5, easing: (t) => 1 - Math.pow(1 - t, 3), ...opts })
  } else {
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
  }
}
