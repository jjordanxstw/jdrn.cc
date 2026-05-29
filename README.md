# Portfolio — Suttawit Kaewmuangfang (Noir)

Portfolio โทนขาว–ดำ สไตล์ Gothic / Cyber-sigilism / Greek sculpture
โมเดล 3D เป็น "บรรยากาศ" เงียบ ๆ ทางขวา (จาง ไม่บังข้อความ) เคลื่อนต่อเนื่องตลอดหน้า

6 sections (ต่อเนื่องด้วย scroll):
1. **Hero** — cinematic
2. **About** — slow atmospheric (ข้อความ sticky กลางจอ)
3. **Skills** — typographic grid
4. **Work** — horizontal scroll (pin / มือถือปัดได้)
5. **Experience** — vertical list
6. **Contact** — minimal footer

Stack: **Vite + React + react-three-fiber + GSAP ScrollTrigger + Lenis**

---

## รัน
```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## ใส่โมเดล 3D
วาง `.glb` ใน `public/models/` แล้วแก้ `models` ใน `src/data/content.js`:
```js
export const models = [
  { url: '/models/psyche.glb', scale: 1.6 },
  { url: '/models/david.glb',  scale: 1.6 },
  { url: '/models/atlas.glb',  scale: 1.6 },
]
```
- ปล่อย `url: null` = ใช้ placeholder
- เก็บสีจริงของโมเดล (ไม่บังคับขาว) → ลบ block แปลงวัสดุใน `Sculpture.jsx`
- โมเดลฟรี: Sketchfab (CC), Scan the World, Poly Haven

## ปรับความ "เด่น/เบา" ของโมเดล  ← จุดที่ขอ
อยู่บนสุดของ `src/three/Rig.jsx`:
```js
const POS_WIDE   = { x: 2.0, y: 0.1, z: -1.2 } // ตำแหน่งบนจอกว้าง (x มาก = ไปขวา)
const POS_NARROW = { x: 0.3, y: 0.4, z: -2.0 } // ตำแหน่งบนมือถือ
const DIM_WIDE   = 0.6   // ความทึบจอกว้าง (ลด = จางลง)
const DIM_NARROW = 0.28  // ความทึบมือถือ
const BASE_SCALE = 0.85  // ขนาดรวม
```
ความสว่างของแสง (ให้โมเดลสลัว/ชัด) ปรับที่ `src/three/Stage.jsx`

## แก้เนื้อหา / ดีไซน์
- ข้อความ + ลิสต์ทั้งหมด → `src/data/content.js`
- สี / ฟอนต์ / ระยะขอบ → `:root` บนสุดของ `src/styles/global.css`
- จังหวะ crossfade โมเดลแต่ละ section → `weight()` ใน `Rig.jsx`
- เมนู navbar → `nav` ใน content.js (ต้องตรงกับ id ของ section)

## โครงสร้าง
```
src/
├─ data/content.js
├─ styles/global.css
├─ lib/{scrollState,lenis}.js
├─ hooks/{useSmoothScroll,useReveal}.js
├─ three/{Stage,Rig,Sculpture}.jsx
└─ components/{Hero,Atmospheric,Skills,Gallery,Experience,Footer,Nav,Frame}.jsx
```
