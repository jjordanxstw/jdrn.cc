import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  children: ReactNode
  fallback: ReactNode
}
interface State {
  hasError: boolean
}

/** Catches render/runtime errors in its subtree (e.g. the WebGL Canvas) and shows a fallback. */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error('[ErrorBoundary] 3D background failed; using static backdrop:', error, info)
    }
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children
  }
}
