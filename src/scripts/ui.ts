// Theme toggle and copy-email. Both are progressive extras: without JS the page renders in the
// system theme and the email is still a plain mailto: link.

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
