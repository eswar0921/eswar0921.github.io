import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: ''
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected rendering error occurred.'
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  handleReload = () => {
    this.setState({ hasError: false, message: '' });
    if (typeof window !== 'undefined') {
      window.location.assign('/');
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen bg-[#08090A] text-[#F3F3F1] flex items-center justify-center px-6">
          <div className="max-w-lg border border-white/10 bg-[#101113] p-8 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#74777C]">
              Recovery Mode
            </p>
            <h1 className="font-serif text-3xl font-normal tracking-tight">
              This view encountered an unexpected interruption.
            </h1>
            <p className="text-sm text-[#A4A6AA] leading-relaxed">
              Your saved browser records remain intact. Return home or reload to restore the
              experience cleanly.
            </p>
            {this.state.message && (
              <p className="font-mono text-xs text-[#74777C] break-words border-t border-white/10 pt-4">
                {this.state.message}
              </p>
            )}
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={this.handleReload}
                className="px-5 py-2.5 bg-[#F3F3F1] text-[#08090A] text-xs font-mono uppercase tracking-[0.16em] hover:bg-white transition-colors"
              >
                Return Home
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 border border-white/15 text-[#F3F3F1] text-xs font-mono uppercase tracking-[0.16em] hover:border-white/40 transition-colors"
              >
                Reload Page
              </button>
            </div>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
