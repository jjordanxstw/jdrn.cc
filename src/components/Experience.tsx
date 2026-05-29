import useReveal from '../hooks/useReveal'
import { experience } from '../data/content'

export default function Experience({ id }: { id: string }) {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="exp" id={id} ref={ref}>
      <span
        className="index reveal"
        style={{ marginBottom: 'clamp(28px,5vh,56px)', display: 'block' }}
      >
        {experience.index}
      </span>
      <div className="exp-list">
        {experience.items.map((it, i) => (
          <div className={`exp-row reveal d${(i % 3) + 1}`} key={it.n}>
            <span className="index">{it.n}</span>
            <span className="role">{it.role}</span>
            <span className="company">{it.company}</span>
            <span className="period">{it.period}</span>
            <p className="desc">{it.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
