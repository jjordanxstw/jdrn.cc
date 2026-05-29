import useReveal from '../hooks/useReveal'
import type { About } from '../types'

// slow / airy section — lede stays centered and sticky while scrolling
export default function Atmospheric({ data, id }: { data: About; id: string }) {
  const ref = useReveal<HTMLElement>()
  const ledeNodes = data.lede.map((part, i) =>
    i === data.lede.length - 1 && data.lede.length > 2 ? (
      <em key={i}>{part}</em>
    ) : (
      <span key={i}>
        {part}
        {i < data.lede.length - 1 ? <br /> : null}
      </span>
    ),
  )
  return (
    <section className="atmo" id={id} ref={ref}>
      <div className="stick">
        <span className="index reveal">{data.index}</span>
        <p className="lede reveal d1">{ledeNodes}</p>
        {data.body && <p className="body reveal d2">{data.body}</p>}
      </div>
    </section>
  )
}
