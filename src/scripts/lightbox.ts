// One shared <dialog> for every [data-zoom] image. Native dialog gives focus trapping,
// Esc to close and focus return for free.

let dialog: HTMLDialogElement | null = null

function ensureDialog() {
  if (dialog) return dialog
  dialog = document.createElement('dialog')
  dialog.className = 'lightbox'
  dialog.innerHTML =
    '<form method="dialog"><button class="lightbox-close" aria-label="Close image">Close</button></form><img alt="" />'
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog?.close()
  })
  document.body.append(dialog)
  return dialog
}

export function mountLightbox() {
  if (document.documentElement.dataset.lightbox) return
  document.documentElement.dataset.lightbox = ''
  document.addEventListener('click', (e) => {
    const trigger = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-zoom]')
    if (!trigger) return
    const d = ensureDialog()
    const img = d.querySelector('img')!
    img.src = trigger.dataset.zoom!
    img.alt = trigger.dataset.alt ?? ''
    d.showModal()
  })
}
