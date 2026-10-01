// Theme + annotation-mode toggles. Both are progressive extras:
// without JS the page renders in the system theme with notes hidden.

const root = document.documentElement

function store(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* storage unavailable: preference lasts for this page view only */
  }
}

// ---- Theme ------------------------------------------------------
const themeButton = document.querySelector<HTMLButtonElement>('[data-theme-toggle]')
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)')

function currentTheme(): 'light' | 'dark' {
  const set = root.dataset.theme
  if (set === 'light' || set === 'dark') return set
  return prefersDark.matches ? 'dark' : 'light'
}

function syncThemeButton() {
  if (!themeButton) return
  const next = currentTheme() === 'dark' ? 'light' : 'dark'
  themeButton.setAttribute('aria-label', `Switch to ${next} theme`)
  themeButton.title = `Switch to ${next} theme`
}

themeButton?.addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark'
  root.dataset.theme = next
  store('theme', next)
  syncThemeButton()
})
prefersDark.addEventListener('change', syncThemeButton)
syncThemeButton()

// ---- Annotation mode ("Why?") -----------------------------------
const annotateButton = document.querySelector<HTMLButtonElement>('[data-annotate-toggle]')
const noteCount = document.querySelectorAll('.note').length

function setAnnotate(on: boolean) {
  if (on) root.dataset.annotate = ''
  else delete root.dataset.annotate
  annotateButton?.setAttribute('aria-pressed', String(on))
  store('annotate', on ? '1' : '0')
}

if (annotateButton) {
  if (noteCount === 0) {
    annotateButton.hidden = true
  } else {
    const count = annotateButton.querySelector('[data-note-count]')
    if (count) count.textContent = String(noteCount)
    annotateButton.setAttribute('aria-pressed', String('annotate' in root.dataset))
    annotateButton.addEventListener('click', () => setAnnotate(!('annotate' in root.dataset)))
  }
}

document.addEventListener('keydown', (event) => {
  if (event.key !== 'a' && event.key !== 'A') return
  if (event.metaKey || event.ctrlKey || event.altKey || noteCount === 0) return
  const target = event.target as HTMLElement | null
  if (target?.closest('input, textarea, select, [contenteditable="true"]')) return
  setAnnotate(!('annotate' in root.dataset))
})
