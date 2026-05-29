import type { IconType } from 'react-icons'
import { FaGithub, FaLinkedin, FaFilePdf } from 'react-icons/fa6'
import useReveal from '../hooks/useReveal'
import { contact, identity } from '../data/content'

const socialIcons: Record<string, IconType> = { GitHub: FaGithub, LinkedIn: FaLinkedin }

export default function Footer() {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="footer" id="contact" ref={ref}>
      <span className="index reveal" style={{ marginBottom: 'clamp(24px,4vh,44px)' }}>
        {contact.index}
      </span>
      <a className="clink reveal d1" href={`mailto:${contact.email}`}>
        {contact.email}
      </a>

      <div className="reveal d2 foot-meta">
        <div className="meta-col">
          <span className="label">Phone</span>
          <a className="val" href={`tel:${contact.phone.replace(/\s/g, '')}`}>
            {contact.phone}
          </a>
        </div>
        <div className="meta-col">
          <span className="label">Line</span>
          <span className="val">{contact.line}</span>
        </div>
        <div className="meta-col">
          <span className="label">Based in</span>
          <span className="val">{contact.location}</span>
        </div>
      </div>

      <div className="reveal d3 foot-bottom">
        <div className="meta-row">
          {contact.socials.map((s) => {
            const Icon = socialIcons[s.label]
            return (
              <a
                className="label foot-link"
                href={s.href}
                target="_blank"
                rel="noreferrer"
                key={s.label}
              >
                {Icon && <Icon className="foot-ico" aria-hidden />}
                {s.label} ↗
              </a>
            )
          })}
          <a
            className="label foot-link"
            href={contact.resumeUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Download résumé (PDF)"
          >
            <FaFilePdf className="foot-ico" aria-hidden />
            Résumé ↗
          </a>
        </div>
        <span className="index">© {identity.name} — 2026</span>
      </div>
    </section>
  )
}
