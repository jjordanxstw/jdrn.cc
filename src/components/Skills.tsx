import useReveal from '../hooks/useReveal'
import { skills } from '../data/content'
import TechGlyph from './TechGlyph'

export default function Skills({ id }: { id: string }) {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="skills" id={id} ref={ref}>
      <span
        className="index reveal"
        style={{ marginBottom: 'clamp(28px,5vh,56px)', display: 'block' }}
      >
        {skills.index}
      </span>
      <div className="skills-grid">
        {skills.groups.map((g, i) => (
          <div className={`skill-col reveal d${i + 1}`} key={g.name}>
            <span className="label" style={{ display: 'block', marginBottom: 18 }}>
              {g.name}
            </span>
            <ul>
              {g.items.map((s) => (
                <li key={s}>
                  <TechGlyph name={s} />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
