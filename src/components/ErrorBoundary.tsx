import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    let display = error.message || 'Something went wrong.';
    try {
      const parsed = JSON.parse(error.message) as { error?: string };
      if (parsed && typeof parsed.error === 'string') {
        display = parsed.error;
      }
    } catch {
      // Plain error message
    }
    return { hasError: true, message: display };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Parhai UI ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-white px-5">
          <div className="max-w-md w-full p-8 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-line)] space-y-4 text-center">
            <h1 className="text-xl font-bold text-[var(--color-ink)]">
              Unable to load this section
            </h1>
            <p className="text-sm text-[var(--color-ink-secondary)] leading-relaxed">
              {this.state.message}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 text-sm font-semibold rounded-lg bg-[var(--color-lime-accent)] text-[var(--color-ink)] hover:bg-[var(--color-lime-bright)] transition-colors cursor-pointer"
            >
              Reload Parhai
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
