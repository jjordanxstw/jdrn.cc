import { useState, useEffect } from 'react'
import { identity, nav } from '../data/content.js'
import { scrollToSection, getLenis } from '../lib/lenis.js'

export default function Nav() {
  const [open, setOpen] = useState(false)

  // เปิดเมนูมือถือ → หยุด smooth scroll พื้นหลัง
  useEffect(() => {
    const l = getLenis()
    if (open) l?.stop()
    else l?.start()
  }, [open])

  const go = (e, item) => {
    e.preventDefault()
    setOpen(false)
    getLenis()?.start()
    scrollToSection(`#${item.toLowerCase()}`)
  }

  return (
    <>
      <nav className="nav">
        <a className="wordmark" href="#index" onClick={(e) => go(e, 'Index')}>{identity.wordmark}</a>

        <div className="menu">
          {nav.map((item) => (
            <a className="label" href={`#${item.toLowerCase()}`} key={item} onClick={(e) => go(e, item)}>{item}</a>
          ))}
        </div>

        <button className={`burger ${open ? 'on' : ''}`} aria-label="Menu" onClick={() => setOpen((v) => !v)}>
          <span /><span />
        </button>
      </nav>

      <div className={`m-menu ${open ? 'open' : ''}`}>
        <div className="m-list">
          {nav.map((item, i) => (
            <a key={item} href={`#${item.toLowerCase()}`} style={{ transitionDelay: `${0.06 * i + 0.12}s` }} onClick={(e) => go(e, item)}>
              <span className="index">0{i + 1}</span>{item}
            </a>
          ))}
        </div>
      </div>
    </>
  )
}
