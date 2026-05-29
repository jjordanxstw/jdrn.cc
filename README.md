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

Stack: **Vite + React + TypeScript + react-three-fiber + GSAP ScrollTrigger + Lenis**

> ⚠️ Animation invariants are documented in [`CLAUDE.md`](./CLAUDE.md). Read it before
> touching scroll/3D code.

---

## รัน
```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # tsc -b && vite build
npm run preview
npm run typecheck    # tsc --noEmit
npm run lint         # eslint (0 warnings)
npm run format       # prettier
```

## ใส่โมเดล 3D
โมเดลจริงถูก compress ด้วย meshopt + ตัด texture (วัสดุถูก override เป็นหินอ่อนอยู่แล้ว ใน
`Sculpture.tsx`) เหลือ ~1.8 MB รวม. แก้ `models` ใน `src/data/content.ts`:
```ts
export const models: ModelDef[] = [
  { url: '/models/psyche.glb', scale: 1.85, label: 'Cupid & Psyche' },
  { url: '/models/angel.glb',  scale: 1.95, label: 'Graveyard Angel' },
  { url: '/models/psyche.glb', scale: 1.85, label: 'Cupid & Psyche' },
]
```
- เพิ่มโมเดลใหม่: วาง `.glb` ต้นฉบับใน `models-src/` (gitignored) แก้ paths ใน
  `scripts/optimize-models.mjs` แล้วรัน `npm run optimize:models` — ได้ไฟล์เล็กใน
  `public/models/` ที่ commit + ship ได้
- ปล่อย `url: null` = ใช้ placeholder sigil
- decoder เป็น meshopt (bundled กับ three-stdlib) — ไม่มี CDN, ไม่ต้อง host draco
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
- ข้อความ + ลิสต์ทั้งหมด → `src/data/content.ts`
- สี / ฟอนต์ / ระยะขอบ → `:root` บนสุดของ `src/styles/global.css`
- จังหวะ crossfade โมเดลแต่ละ section → `weight()` ใน `Rig.tsx`
- เมนู navbar → `nav` ใน content.ts (ต้องตรงกับ id ของ section)

## โครงสร้าง
```
src/
├─ data/content.ts            # เนื้อหา + SEO ทั้งหมด
├─ types.ts                   # type ของเนื้อหา
├─ styles/global.css
├─ lib/{scrollState,lenis,capabilities}.ts
├─ hooks/{useSmoothScroll,useReveal}.ts
├─ three/{Background,Stage,Rig,Sculpture}.tsx   # Background = lazy + fallback gate
└─ components/{Hero,Atmospheric,Skills,Gallery,Experience,Footer,Nav,Frame,
              StaticBackdrop,ErrorBoundary}.tsx
scripts/optimize-models.mjs   # one-time GLB compressor (meshopt)
```
