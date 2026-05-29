import useReveal from '../hooks/useReveal'
import { hero } from '../data/content'

export default function Hero() {
  const ref = useReveal<HTMLElement>()
  return (
    <section className="hero" id="index" ref={ref}>
      <div
        className="reveal"
        style={{ position: 'absolute', top: 'calc(var(--pad) + 64px)', left: 'var(--pad)' }}
      >
        <span className="label">{hero.kicker}</span>
      </div>
      <h1 className="display reveal d1">
        {hero.line1}
        <br />
        <em>{hero.line2}</em>
        <br />
        {hero.line3}
      </h1>
      <div
        className="reveal d2"
        style={{
          marginTop: 28,
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
          alignItems: 'baseline',
        }}
      >
        <span className="label">
          {hero.name} · {hero.role}
        </span>
        <span className="index">{hero.meta}</span>
      </div>
      <div className="hint">
        <span className="label" style={{ fontSize: 10 }}>
          Scroll
        </span>
        <span className="line" />
      </div>
    </section>
  )
}
