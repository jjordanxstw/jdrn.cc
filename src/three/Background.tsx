import { Suspense, lazy, useState } from 'react'
import StaticBackdrop from '../components/StaticBackdrop'
import ErrorBoundary from '../components/ErrorBoundary'
import { isWebGLAvailable, prefersReducedMotion } from '../lib/capabilities'

// Lazy chunk: three.js + drei + the model preload only download for capable clients.
const Stage = lazy(() => import('./Stage'))

export default function Background() {
  // Decide once on mount (client-only app, no SSR): skip 3D when motion is reduced or
  // WebGL is missing — the static backdrop keeps the site fully usable.
  const [enable3D] = useState(() => !prefersReducedMotion() && isWebGLAvailable())

  if (!enable3D) return <StaticBackdrop />

  return (
    <ErrorBoundary fallback={<StaticBackdrop />}>
      <Suspense fallback={<StaticBackdrop />}>
        <Stage />
      </Suspense>
    </ErrorBoundary>
  )
}
