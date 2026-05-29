import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { identity, nav } from '../data/content'
import { scrollToSection, getLenis } from '../lib/lenis'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const burgerRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  // Opening the mobile menu — pause background smooth scrolling
  useEffect(() => {
    const l = getLenis()
    if (open) l?.stop()
    else l?.start()
  }, [open])

  // a11y: when menu opens — focus first link, trap Tab inside the menu (focus trap), Esc closes
  useEffect(() => {
    if (!open) return
    const menu = menuRef.current
    if (!menu) return
    const focusables = () => Array.from(menu.querySelectorAll<HTMLElement>('a[href], button'))
    focusables()[0]?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setOpen(false)
        getLenis()?.start()
        burgerRef.current?.focus()
        return
      }
      if (e.key === 'Tab') {
        const items = focusables()
        if (items.length === 0) return
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const go = (e: MouseEvent<HTMLAnchorElement>, item: string) => {
    e.preventDefault()
    setOpen(false)
    getLenis()?.start()
    scrollToSection(`#${item.toLowerCase()}`)
  }

  return (
    <>
      <nav className="nav">
        <a
          className="wordmark"
          href="#index"
          aria-label={`${identity.name} — back to top`}
          onClick={(e) => go(e, 'Index')}
        >
          {identity.wordmark}
        </a>

        <div className="menu">
          {nav.map((item) => (
            <a
              className="label"
              href={`#${item.toLowerCase()}`}
              key={item}
              onClick={(e) => go(e, item)}
            >
              {item}
            </a>
          ))}
        </div>

        <button
          ref={burgerRef}
          type="button"
          className={`burger ${open ? 'on' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </nav>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`m-menu ${open ? 'open' : ''}`}
        aria-hidden={!open}
      >
        <div className="m-list">
          {nav.map((item, i) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              style={{ transitionDelay: `${0.06 * i + 0.12}s` }}
              onClick={(e) => go(e, item)}
            >
              <span className="index">0{i + 1}</span>
              {item}
            </a>
          ))}
        </div>
      </div>
    </>
  )
}
