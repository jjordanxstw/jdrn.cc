import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '../data/content'
import type { ProjectItem } from '../types'
import TechGlyph from './TechGlyph'

gsap.registerPlugin(ScrollTrigger)

export default function Gallery({ id }: { id: string }) {
  const section = useRef<HTMLElement>(null)
  const pin = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [n, setN] = useState(1)
  const total = projects.items.length

  useEffect(() => {
    const mm = gsap.matchMedia()

    // ⚠️ INVARIANT — DESKTOP (motion allowed): pin section + scrub track x.
    // prefers-reduced-motion is excluded here so it falls through to the native branch.
    mm.add('(min-width: 721px) and (prefers-reduced-motion: no-preference)', () => {
      const trackEl = track.current
      const sectionEl = section.current
      const pinEl = pin.current
      if (!trackEl || !sectionEl || !pinEl) return
      const getDist = () => trackEl.scrollWidth - window.innerWidth
      const tween = gsap.to(trackEl, {
        x: () => -getDist(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top top',
          end: () => '+=' + getDist(),
          pin: pinEl,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self: ScrollTrigger) =>
            setN(Math.min(total, 1 + Math.floor(self.progress * total))),
        },
      })
      return () => tween.scrollTrigger?.kill()
    })

    // MOBILE or reduced-motion: native horizontal swipe + update counter
    mm.add('(max-width: 720px), (prefers-reduced-motion: reduce)', () => {
      const el = pin.current
      if (!el) return
      const onScroll = () => {
        const max = el.scrollWidth - el.clientWidth || 1
        setN(Math.min(total, 1 + Math.round((el.scrollLeft / max) * (total - 1))))
      }
      el.addEventListener('scroll', onScroll, { passive: true })
      return () => el.removeEventListener('scroll', onScroll)
    })

    return () => mm.revert()
  }, [total])

  const Card = ({ it }: { it: ProjectItem }) => {
    const inner = (
      <>
        {it.image && (
          <img
            className="card-img"
            src={it.image}
            alt=""
            aria-hidden
            loading="lazy"
            decoding="async"
          />
        )}
        <div className="card-top">
          <span className="num">{it.n}</span>
          {it.href && (
            <span className="card-go" aria-hidden>
              ↗
            </span>
          )}
        </div>
        <div className="card-body">
          <div className="ct">{it.title}</div>
          <p className="cd">{it.description}</p>
        </div>
        <ul className="techs">
          {it.technologies.map((t) => (
            <li className="tech" key={t}>
              <TechGlyph name={t} />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </>
    )
    return it.href ? (
      <a className="card" href={it.href} target="_blank" rel="noreferrer">
        {inner}
      </a>
    ) : (
      <div className="card">{inner}</div>
    )
  }

  return (
    <section className="gallery" id={id} ref={section}>
      <div className="head">
        <span className="index">{projects.index}</span>
        <span className="index">
          {String(n).padStart(3, '0')} / {String(total).padStart(3, '0')}
        </span>
      </div>
      <div className="pin" ref={pin}>
        <div className="track" ref={track}>
          {projects.items.map((it) => (
            <Card key={it.n} it={it} />
          ))}
        </div>
      </div>
    </section>
  )
}
