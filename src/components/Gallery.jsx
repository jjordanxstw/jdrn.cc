import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../data/content.js'

gsap.registerPlugin(ScrollTrigger)

export default function Gallery({ id }) {
  const section = useRef()
  const pin = useRef()
  const track = useRef()
  const [n, setN] = useState(1)
  const total = projects.items.length

  useEffect(() => {
    const mm = gsap.matchMedia()

    // DESKTOP: pin section แล้วเลื่อนการ์ดแนวนอนตาม scroll
    mm.add('(min-width: 721px)', () => {
      const getDist = () => track.current.scrollWidth - window.innerWidth
      const tween = gsap.to(track.current, {
        x: () => -getDist(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: () => '+=' + getDist(),
          pin: pin.current,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (s) => setN(Math.min(total, 1 + Math.floor(s.progress * total))),
        },
      })
      return () => tween.scrollTrigger?.kill()
    })

    // MOBILE: ปัดแนวนอนแบบ native + อัปเดตตัวนับ
    mm.add('(max-width: 720px)', () => {
      const el = pin.current
      const onScroll = () => {
        const max = el.scrollWidth - el.clientWidth || 1
        setN(Math.min(total, 1 + Math.round((el.scrollLeft / max) * (total - 1))))
      }
      el.addEventListener('scroll', onScroll, { passive: true })
      return () => el.removeEventListener('scroll', onScroll)
    })

    return () => mm.revert()
  }, [total])

  const Card = ({ it }) => {
    const inner = (
      <>
        <span className="num">{it.n}</span>
        <div className="ct">{it.title}</div>
        <span className="cs">{it.stack}{it.href ? '  ↗' : ''}</span>
      </>
    )
    return it.href
      ? <a className="card" href={it.href} target="_blank" rel="noreferrer">{inner}</a>
      : <div className="card">{inner}</div>
  }

  return (
    <section className="gallery" id={id} ref={section}>
      <div className="head">
        <span className="index">{projects.index}</span>
        <span className="index">{String(n).padStart(3, '0')} / {String(total).padStart(3, '0')}</span>
      </div>
      <div className="pin" ref={pin}>
        <div className="track" ref={track}>
          {projects.items.map((it) => <Card key={it.n} it={it} />)}
        </div>
      </div>
    </section>
  )
}
