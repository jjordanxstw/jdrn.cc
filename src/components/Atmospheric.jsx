import useReveal from '../hooks/useReveal.js'

// section ช้า/โล่ง — ข้อความติดอยู่กลางจอ (sticky) ขณะเลื่อนผ่าน
export default function Atmospheric({ data, id }) {
  const ref = useReveal()
  const ledeNodes = data.lede.map((part, i) =>
    i === data.lede.length - 1 && data.lede.length > 2
      ? <em key={i}>{part}</em>
      : <span key={i}>{part}{i < data.lede.length - 1 ? <br /> : null}</span>
  )
  return (
    <section className={`atmo ${data.align === 'right' ? 'right' : ''}`} id={id} ref={ref}>
      <div className="stick">
        <span className="index reveal">{data.index}</span>
        <p className="lede reveal d1">{ledeNodes}</p>
        {data.body && <p className="body reveal d2">{data.body}</p>}
      </div>
    </section>
  )
}
