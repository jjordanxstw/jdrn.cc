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

// ---- Annotation mode ("Notes" switch, or the A key) -------------------------
const annotateSwitch = document.querySelector<HTMLButtonElement>('[data-annotate-toggle]')
const noteCount = document.querySelectorAll('.note').length

function setAnnotate(on: boolean) {
  if (on) root.dataset.annotate = ''
  else delete root.dataset.annotate
  annotateSwitch?.setAttribute('aria-checked', String(on))
  store('annotate', on ? '1' : '0')
}

if (annotateSwitch) {
  if (noteCount === 0) {
    annotateSwitch.hidden = true
  } else {
    annotateSwitch.setAttribute('aria-checked', String('annotate' in root.dataset))
    annotateSwitch.addEventListener('click', () => setAnnotate(!('annotate' in root.dataset)))
  }
}

document.addEventListener('keydown', (event) => {
  if (event.key !== 'a' && event.key !== 'A') return
  if (event.metaKey || event.ctrlKey || event.altKey || noteCount === 0) return
  const target = event.target as HTMLElement | null
  if (target?.closest('input, textarea, select, [contenteditable="true"]')) return
  setAnnotate(!('annotate' in root.dataset))
})

// ---- Copy email -----------------------------------------------------------------
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
  const label = button.querySelector<HTMLElement>('[data-copy-label]')
  const initial = label?.textContent ?? ''
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy ?? '')
      if (label) label.textContent = 'Copied'
    } catch {
      if (label) label.textContent = 'Copy failed'
    }
    setTimeout(() => {
      if (label) label.textContent = initial
    }, 1800)
  })
})
