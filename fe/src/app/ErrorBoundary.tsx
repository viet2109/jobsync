import ErrorFallback, {
  type ErrorFallbackProps,
} from "@/components/feedback/ErrorFallback";
import { Component, type ErrorInfo, type ReactNode } from "react";

type ErrorBoundaryFallback =
  | ReactNode
  | ((props: ErrorFallbackProps) => ReactNode);

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ErrorBoundaryFallback;
}

interface ErrorBoundaryState {
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    error: null,
    errorInfo: null,
  };

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    this.setState({ errorInfo });

    if (import.meta.env.DEV) {
      console.error("Uncaught application error:", error, errorInfo);
    }
  }

  resetErrorBoundary = (): void => {
    this.setState({ error: null, errorInfo: null });
  };

  render() {
    const { children, fallback } = this.props;
    const { error, errorInfo } = this.state;

    if (error) {
      const fallbackProps: ErrorFallbackProps = {
        componentStack: errorInfo?.componentStack ?? undefined,
        error,
        resetErrorBoundary: this.resetErrorBoundary,
      };

      if (typeof fallback === "function") {
        return fallback(fallbackProps);
      }

      if (fallback) {
        return fallback;
      }

      return <ErrorFallback {...fallbackProps} />;
    }

    return children;
  }
}

export default ErrorBoundary;
