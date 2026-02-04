// src/components/error/AdminErrorBoundary.jsx

import { Component } from "react";

export default class AdminErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // 🔥 Log to monitoring later (Sentry, Datadog, etc.)
    console.error("Admin Module Error:", error, info);
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-10 text-center">
          <h2 className="text-lg font-semibold mb-2">
            Something went wrong
          </h2>
          <p className="text-sm text-gray-600 mb-4">
            This module failed to load. You can try again.
          </p>

          <button
            onClick={this.handleRetry}
            className="border px-4 py-2 rounded"
          >
            Retry
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
