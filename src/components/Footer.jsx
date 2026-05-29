import useReveal from '../hooks/useReveal.js'
import { contact, identity } from '../data/content.js'

export default function Footer() {
  const ref = useReveal()
  return (
    <section className="footer" id="contact" ref={ref}>
      <span className="index reveal" style={{ marginBottom: 'clamp(24px,4vh,44px)' }}>{contact.index}</span>
      <a className="clink reveal d1" href={`mailto:${contact.email}`}>{contact.email}</a>

      <div className="reveal d2 foot-meta">
        <div className="meta-col"><span className="label">Phone</span><span className="val">{contact.phone}</span></div>
        <div className="meta-col"><span className="label">Line</span><span className="val">{contact.line}</span></div>
        <div className="meta-col"><span className="label">Based in</span><span className="val">{contact.location}</span></div>
      </div>

      <div className="reveal d3 foot-bottom">
        <div className="meta-row">
          {contact.socials.map((s) => (
            <a className="label" style={{ color: 'var(--bone)' }} href={s.href} target="_blank" rel="noreferrer" key={s.label}>{s.label} ↗</a>
          ))}
        </div>
        <span className="index">© {identity.name} — 2026</span>
      </div>
    </section>
  )
}
