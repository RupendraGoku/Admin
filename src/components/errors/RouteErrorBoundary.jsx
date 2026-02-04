import ErrorBoundary from "./ErrorBoundary";

export default function RouteErrorBoundary({ children }) {
  return (
    <ErrorBoundary
      fallback={
        <div className="p-6 text-red-600">
          <h2 className="font-semibold mb-2">
            Something went wrong
          </h2>
          <p className="text-sm">
            This section failed to load. Please refresh.
          </p>
        </div>
      }
    >
      {children}
    </ErrorBoundary>
  );
}
