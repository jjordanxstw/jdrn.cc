// กรอบ hairline + เครื่องหมาย registration ที่มุมจอ (technical / cyber-sigil)
// + ออร์นาเมนต์มุมกอทิก 4 มุม ชิดขอบจอ (ใช้รูปซ้าย/ขวา แล้วพลิกแนวตั้งสำหรับมุมล่าง)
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
