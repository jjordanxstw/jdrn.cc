// hairline frame + registration marks at the viewport corners (technical / cyber-sigil)
// + gothic corner ornaments in the four corners (mirror/flip assets for bottom corners)
export default function Frame() {
  return (
    <div className="frame" aria-hidden>
      <span className="v l" />
      <span className="v r" />
      <span className="mark tl" />
      <span className="mark tr" />
      <span className="mark bl" />
      <span className="mark br" />
      <img className="corner corner-tl" src="/corner-left.png" alt="" />
      <img className="corner corner-tr" src="/corner-right.png" alt="" />
      <img className="corner corner-bl" src="/corner-left.png" alt="" />
      <img className="corner corner-br" src="/corner-right.png" alt="" />
    </div>
  )
}
