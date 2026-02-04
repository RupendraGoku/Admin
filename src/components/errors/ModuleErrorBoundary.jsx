import { Component } from "react";

export default class ModuleErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error(
      `[Module Error] ${this.props.name || "Unknown"}`,
      error,
      info
    );
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-10 text-center">
          <h2 className="text-lg font-semibold mb-2">
            Something went wrong
          </h2>

          <p className="text-sm text-gray-600 mb-4">
            This module failed to load.
          </p>

          {process.env.NODE_ENV === "development" && (
            <pre className="text-left bg-gray-100 p-3 rounded text-xs overflow-auto mb-4">
              {String(this.state.error)}
            </pre>
          )}

          <button
            onClick={this.handleRetry}
            className="border px-4 py-1 rounded"
          >
            Retry
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
