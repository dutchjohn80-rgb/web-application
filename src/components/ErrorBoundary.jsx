import { Component } from 'react'

class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error)
    console.error('Error info:', errorInfo)
    
    // Clear error after 2 seconds to allow retry
    setTimeout(() => {
      this.setState({ hasError: false, error: null })
    }, 2000)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-semibold text-white mb-4">Something went wrong</h2>
            <p className="text-slate-400 mb-2">Please refresh the page or try again later.</p>
            <p className="text-slate-500 mb-6 text-sm">(Auto-retrying in 2 seconds...)</p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              Refresh Page
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary