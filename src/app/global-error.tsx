'use client'

// Global error boundary - catches any errors that escape regular error boundaries  
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div data-zylo-id="zylo-8aa2869dc32d" data-zylo-kind="container" data-zylo-cap="247" className="min-h-screen flex items-center justify-center p-8 font-sans">
      <div data-zylo-id="zylo-7825abc9562c" data-zylo-kind="container" data-zylo-cap="247" className="text-center max-w-md">
        <h1 data-zylo-id="zylo-cd8eafda736f" data-zylo-kind="text" data-zylo-cap="282" className="text-2xl font-bold mb-4 text-red-600">
          Something went wrong!
        </h1>
        <p data-zylo-id="zylo-ea62b7e5ec0a" data-zylo-kind="text" data-zylo-cap="282" className="text-lg mb-8 text-gray-600">
          The application encountered an unexpected error. This is likely temporary.
        </p>
        <div data-zylo-id="zylo-b44f9e1a46c1" data-zylo-kind="container" data-zylo-cap="247" className="flex gap-4 justify-center flex-wrap">
          <button data-zylo-id="zylo-31f9d802ba32" data-zylo-kind="button" data-zylo-cap="126"
            onClick={reset}
            className="px-6 py-3 bg-blue-500 text-white border-0 rounded-lg cursor-pointer text-base hover:bg-blue-600"
          >
            Try Again
          </button>
          <button data-zylo-id="zylo-036727933f24" data-zylo-kind="button" data-zylo-cap="126"
            onClick={() => window.location.href = '/'}
            className="px-6 py-3 bg-gray-500 text-white border-0 rounded-lg cursor-pointer text-base hover:bg-gray-600"
          >
            Go Home
          </button>
        </div>
        {process.env.NODE_ENV === 'development' && (
          <details data-zylo-id="zylo-d2b760dd83da" data-zylo-kind="container" data-zylo-cap="247" className="mt-8 text-left">
            <summary data-zylo-id="zylo-6ef41dc3ae96" data-zylo-kind="container" data-zylo-cap="247" className="cursor-pointer font-bold">
              Error Details (Development Only)
            </summary>
            <pre data-zylo-id="zylo-225088bda52f" data-zylo-kind="text" data-zylo-cap="282" className="mt-4 p-4 bg-gray-100 rounded-lg text-sm overflow-auto">
              {error.message}
              {error.stack && '\n\nStack trace:\n' + error.stack}
            </pre>
          </details>
        )}
      </div>
    </div>
  )
}