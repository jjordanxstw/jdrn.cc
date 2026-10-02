// Diagram interaction: hover/focus a node to light its connections; pick a flow to step through it.
// Highlight = everything else fades; the active nodes invert (emphasis by inversion).

import type { DiagramFlow } from '../data/diagrams'

export function mountDiagram(figure: HTMLElement) {
  const flows: DiagramFlow[] = JSON.parse(figure.dataset.flows ?? '[]')
  const adjacency: [string, string, string][] = JSON.parse(figure.dataset.edges ?? '[]')
  const nodes = [...figure.querySelectorAll<SVGGElement>('[data-node]')]
  const edges = [...figure.querySelectorAll<SVGLineElement>('[data-edge]')]
  const flowButtons = [...figure.querySelectorAll<HTMLButtonElement>('[data-flow]')]
  const stepper = figure.querySelector<HTMLElement>('[data-stepper]')
  const stepText = figure.querySelector<HTMLElement>('[data-step-text]')
  const stepCount = figure.querySelector<HTMLElement>('[data-step-count]')
  const prev = figure.querySelector<HTMLButtonElement>('[data-step="-1"]')
  const next = figure.querySelector<HTMLButtonElement>('[data-step="1"]')
  const reset = figure.querySelector<HTMLButtonElement>('[data-step-reset]')

  let flow: DiagramFlow | null = null
  let step = 0
  let pinned: string | null = null

  function light(on: { nodes: string[]; edges: string[]; hot: string[] } | null) {
    if (!on) {
      delete figure.dataset.lit
      nodes.forEach((n) => n.classList.remove('on', 'hot'))
      edges.forEach((e) => e.classList.remove('on'))
      return
    }
    figure.dataset.lit = ''
    nodes.forEach((n) => {
      const id = n.dataset.node!
      n.classList.toggle('on', on.nodes.includes(id))
      n.classList.toggle('hot', on.hot.includes(id))
    })
    edges.forEach((e) => e.classList.toggle('on', on.edges.includes(e.dataset.edge!)))
  }

  function neighbourhood(id: string) {
    const touching = adjacency.filter(([, from, to]) => from === id || to === id)
    const ids = new Set([id, ...touching.flatMap(([, from, to]) => [from, to])])
    return { nodes: [...ids], edges: touching.map(([edge]) => edge), hot: [id] }
  }

  function showStep() {
    if (!flow) return
    const s = flow.steps[step]
    light({ nodes: s.nodes, edges: s.edges, hot: s.nodes })
    if (stepText) stepText.textContent = s.text
    if (stepCount) stepCount.textContent = `${step + 1} / ${flow.steps.length}`
    if (prev) prev.disabled = step === 0
    if (next) next.disabled = step === flow.steps.length - 1
  }

  function selectFlow(id: string | null) {
    flow = flows.find((f) => f.id === id) ?? null
    step = 0
    pinned = null
    nodes.forEach((n) => n.setAttribute('aria-pressed', 'false'))
    flowButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.flow === id)))
    if (stepper) stepper.hidden = !flow
    if (flow) showStep()
    else light(null)
  }

  function restore() {
    if (pinned) light(neighbourhood(pinned))
    else if (flow) showStep()
    else light(null)
  }

  flowButtons.forEach((b) =>
    b.addEventListener('click', () =>
      selectFlow(flow?.id === b.dataset.flow ? null : b.dataset.flow!),
    ),
  )
  prev?.addEventListener('click', () => {
    step = Math.max(0, step - 1)
    showStep()
  })
  next?.addEventListener('click', () => {
    if (flow) step = Math.min(flow.steps.length - 1, step + 1)
    showStep()
  })
  reset?.addEventListener('click', () => selectFlow(null))

  nodes.forEach((n) => {
    const id = n.dataset.node!
    n.addEventListener('pointerenter', () => light(neighbourhood(id)))
    n.addEventListener('pointerleave', restore)
    n.addEventListener('focus', () => light(neighbourhood(id)))
    n.addEventListener('blur', restore)
    const toggle = () => {
      pinned = pinned === id ? null : id
      nodes.forEach((m) => m.setAttribute('aria-pressed', String(m.dataset.node === pinned)))
      restore()
    }
    n.addEventListener('click', toggle)
    n.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        toggle()
      }
    })
  })
}
