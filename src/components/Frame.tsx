// กรอบ hairline + เครื่องหมาย registration ที่มุมจอ (technical / cyber-sigil)
export default function Frame() {
  return (
    <div className="frame" aria-hidden>
      <span className="v l" />
      <span className="v r" />
      <span className="mark tl" />
      <span className="mark tr" />
      <span className="mark bl" />
      <span className="mark br" />
    </div>
  )
}
