'use client';

/**
 * Error Boundary Component
 *
 * Catches JavaScript errors anywhere in the child component tree,
 * logs those errors, and displays a fallback UI.
 */

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log error to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Error Boundary caught an error:', error, errorInfo);
    }

    // TODO: Log to error reporting service (Sentry, LogRocket, etc.)
    // logErrorToService(error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      // Custom fallback UI
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Default fallback UI
      return (
        <div data-zylo-id="zylo-3278a940c2b7" data-zylo-kind="container" data-zylo-cap="247" className="flex min-h-screen items-center justify-center p-4">
          <div data-zylo-id="zylo-d9561f73ff47" data-zylo-kind="container" data-zylo-cap="247" className="w-full max-w-md">
            <Alert data-zylo-id="zylo-98ebaa56bea6" data-zylo-kind="container" data-zylo-cap="247" variant="destructive">
              <AlertTriangle data-zylo-id="zylo-85ecae87468f" data-zylo-kind="icon" data-zylo-cap="86" className="h-4 w-4" />
              <AlertTitle data-zylo-id="zylo-4e4c37157501" data-zylo-kind="container" data-zylo-cap="247">Something went wrong</AlertTitle>
              <AlertDescription data-zylo-id="zylo-a7958089b519" data-zylo-kind="container" data-zylo-cap="247" className="mt-2">
                {process.env.NODE_ENV === 'development' ? (
                  <div data-zylo-id="zylo-4d1c4c17b378" data-zylo-kind="container" data-zylo-cap="247" className="space-y-2">
                    <p data-zylo-id="zylo-fa3e5142b955" data-zylo-kind="text" data-zylo-cap="282" className="font-semibold">{this.state.error?.name}</p>
                    <p data-zylo-id="zylo-bae72c86e334" data-zylo-kind="text" data-zylo-cap="282" className="text-sm">{this.state.error?.message}</p>
                    {this.state.error?.stack && (
                      <pre data-zylo-id="zylo-87ce00373908" data-zylo-kind="text" data-zylo-cap="282" className="mt-2 max-h-40 overflow-auto rounded bg-black/10 p-2 text-xs">
                        {this.state.error.stack}
                      </pre>
                    )}
                  </div>
                ) : (
                  <p data-zylo-id="zylo-3faa49c0cdf6" data-zylo-kind="text" data-zylo-cap="282">An unexpected error occurred. Please try refreshing the page.</p>
                )}
              </AlertDescription>
            </Alert>

            <div data-zylo-id="zylo-7617847626fc" data-zylo-kind="container" data-zylo-cap="247" className="mt-4 flex gap-2">
              <Button data-zylo-id="zylo-c5fee7268129" data-zylo-kind="container" data-zylo-cap="247" onClick={this.handleReset} variant="outline" className="flex-1">
                Try Again
              </Button>
              <Button data-zylo-id="zylo-ae25362404f0" data-zylo-kind="container" data-zylo-cap="247"
                onClick={() => window.location.reload()}
                variant="default"
                className="flex-1"
              >
                Refresh Page
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
