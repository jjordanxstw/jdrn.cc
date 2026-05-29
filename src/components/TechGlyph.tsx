import { techIcons } from '../data/techIcons'

// Monochrome brand glyph for a tech name; falls back to a small diamond when no
// brand icon exists (keeps every tech pill visually consistent).
export default function TechGlyph({ name }: { name: string }) {
  const Icon = techIcons[name]
  return Icon ? (
    <Icon className="glyph" aria-hidden />
  ) : (
    <span className="glyph glyph-fallback" aria-hidden />
  )
}
