import { Component } from 'react'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = {
      error: null,
    }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Application crashed:', error, errorInfo)
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen items-center justify-center px-4 py-10">
          <div className="glass-panel max-w-2xl p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-rose-600">
              Runtime Error
            </p>
            <h1 className="mt-3 text-3xl font-extrabold text-slate-900">
              The app hit an error while loading
            </h1>
            <p className="mt-3 text-slate-600">
              Refresh the page once. If it still fails, share the message below and I can fix the
              exact issue.
            </p>
            <pre className="mt-6 overflow-auto rounded-2xl bg-slate-950 p-4 text-sm text-slate-100">
              {String(this.state.error?.message || this.state.error)}
            </pre>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
